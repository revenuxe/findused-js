-- Linked-project smoke test. Every test write is rolled back.
BEGIN;
SET LOCAL ROLE anon;
DO $$
DECLARE receipt TEXT; selected_model UUID;
BEGIN
  SELECT id INTO selected_model FROM public.models WHERE active LIMIT 1;
  IF selected_model IS NULL THEN RAISE EXCEPTION 'No public catalog models'; END IF;
  receipt := public.create_sell_booking(selected_model, 'Migration Test', '9999999999', '560045');
  IF receipt NOT LIKE 'FUD-%' THEN RAISE EXCEPTION 'Invalid sell receipt'; END IF;
  receipt := public.create_repair_booking(jsonb_build_object('customer_name', 'Migration Test',
    'customer_phone', '9999999999', 'model_name', 'Test laptop', 'issue_category', 'Hardware'));
  IF receipt IS NULL THEN RAISE EXCEPTION 'Missing repair receipt'; END IF;
  INSERT INTO public.contact_submissions(name,email,message)
  VALUES('Migration Test','migration-test@example.invalid','Rollback test');
  INSERT INTO public.simple_forms(name,phone,selling_type,model)
  VALUES('Migration Test','9999999999','laptop','Test laptop');
  IF EXISTS (SELECT 1 FROM public.sell_requests) OR EXISTS (SELECT 1 FROM public.repair_requests)
     OR EXISTS (SELECT 1 FROM public.contact_submissions) THEN
    RAISE EXCEPTION 'Guest can read private customer records';
  END IF;
  IF has_function_privilege('anon','public.make_user_admin(text)','EXECUTE') THEN
    RAISE EXCEPTION 'Public admin escalation remains enabled';
  END IF;
END $$;
RESET ROLE;
SELECT set_config('request.jwt.claim.sub', (SELECT id::text FROM auth.users WHERE email='admin@findused.in'), true);
SET LOCAL ROLE authenticated;
DO $$ BEGIN
  IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Admin role missing'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.sell_requests WHERE config->>'customer_name'='Migration Test')
     OR NOT EXISTS (SELECT 1 FROM public.contact_submissions WHERE email='migration-test@example.invalid') THEN
    RAISE EXCEPTION 'Admin cannot manage submissions';
  END IF;
  UPDATE public.contact_submissions SET message='Admin update verified' WHERE email='migration-test@example.invalid';
  DELETE FROM public.contact_submissions WHERE email='migration-test@example.invalid';
END $$;
DO $$
DECLARE t record; category_id uuid; affected integer;
BEGIN
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    IF NOT has_table_privilege('authenticated', format('public.%I', t.tablename), 'SELECT,INSERT,UPDATE,DELETE') THEN
      RAISE EXCEPTION 'Admin SQL privileges missing on %', t.tablename;
    END IF;
    EXECUTE format('SELECT count(*) FROM public.%I', t.tablename);
  END LOOP;
  INSERT INTO public.categories(name,slug) VALUES('Rollback admin test','findused-rollback-test') RETURNING id INTO category_id;
  UPDATE public.categories SET name='Admin update verified' WHERE id=category_id;
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 1 THEN RAISE EXCEPTION 'Admin catalog update failed'; END IF;
  DELETE FROM public.categories WHERE id=category_id;
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 1 THEN RAISE EXCEPTION 'Admin catalog delete failed'; END IF;
END $$;
RESET ROLE;
-- An unrelated signed-in user must not read customer leads or gain admin access.
SELECT set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000001', true);
SET LOCAL ROLE authenticated;
DO $$ BEGIN
  IF public.has_role(auth.uid(),'admin') OR EXISTS(SELECT 1 FROM public.contact_submissions)
    OR EXISTS(SELECT 1 FROM public.simple_forms) OR EXISTS(SELECT 1 FROM public.sell_requests)
    OR EXISTS(SELECT 1 FROM public.repair_requests) THEN
    RAISE EXCEPTION 'Non-admin can access private customer data';
  END IF;
  IF has_function_privilege('authenticated','public.make_user_admin(text)','EXECUTE') THEN
    RAISE EXCEPTION 'Authenticated role can escalate to admin';
  END IF;
END $$;
ROLLBACK;
SELECT 'PASS: catalog, guest bookings, contact/quick forms, privacy, admin read/update/delete; all writes rolled back' AS result;
