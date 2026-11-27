-- Provision the existing verified FindUsed account without changing its password.
DO $$
DECLARE admin_uid uuid; t record;
BEGIN
  SELECT id INTO admin_uid FROM auth.users
  WHERE lower(email) = 'admin@findused.in' AND email_confirmed_at IS NOT NULL;
  IF admin_uid IS NULL THEN
    RAISE EXCEPTION 'Create and verify admin@findused.in before applying this migration';
  END IF;

  INSERT INTO public.profiles (id, email, full_name)
  SELECT id, email, coalesce(raw_user_meta_data->>'full_name', '') FROM auth.users
  ON CONFLICT (id) DO NOTHING;
  UPDATE public.profiles SET full_name = 'FindUsed Admin' WHERE id = admin_uid AND coalesce(full_name, '') = '';
  INSERT INTO public.user_roles (user_id, role) VALUES (admin_uid, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;

  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.tablename);
    EXECUTE format('DROP POLICY IF EXISTS "Hulumart admins manage all" ON public.%I', t.tablename);
    EXECUTE format('DROP POLICY IF EXISTS "FindUsed admins manage all" ON public.%I', t.tablename);
    EXECUTE format('CREATE POLICY "FindUsed admins manage all" ON public.%I FOR ALL TO authenticated USING (public.has_role(auth.uid(), ''admin'')) WITH CHECK (public.has_role(auth.uid(), ''admin''))', t.tablename);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO authenticated', t.tablename);
  END LOOP;
END $$;

-- Role changes remain a privileged server operation, never a public signup action.
REVOKE ALL ON FUNCTION public.make_user_admin(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.make_user_admin(text) TO service_role;

CREATE OR REPLACE FUNCTION public.generate_sell_order_number()
RETURNS text LANGUAGE sql VOLATILE SET search_path = public AS $$
  SELECT 'FUD-' || to_char(now(), 'YYMMDD') || '-' || upper(substring(replace(gen_random_uuid()::text, '-', '') FROM 1 FOR 12));
$$;

UPDATE public.blogs SET
  title = replace(replace(title, 'Hulumart', 'FindUsed'), 'Laptap', 'FindUsed'),
  excerpt = replace(replace(excerpt, 'Hulumart', 'FindUsed'), 'Laptap', 'FindUsed'),
  content = replace(replace(replace(replace(replace(replace(content,
    'hulumart.com@gmail.com', 'findusedstore@gmail.com'), 'laptap.in@gmail.com', 'findusedstore@gmail.com'),
    'https://www.hulumart.com', 'https://findused.in'), 'https://www.laptap.in', 'https://findused.in'), 'Hulumart', 'FindUsed'), 'Laptap', 'FindUsed'),
  meta_title = replace(replace(meta_title, 'Hulumart', 'FindUsed'), 'Laptap', 'FindUsed'),
  meta_description = replace(replace(meta_description, 'Hulumart', 'FindUsed'), 'Laptap', 'FindUsed'),
  author = replace(replace(author, 'Hulumart', 'FindUsed'), 'Laptap', 'FindUsed');

NOTIFY pgrst, 'reload schema';
