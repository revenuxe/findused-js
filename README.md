# FindUsed — Tech Resale & Repair Platform

India's most trusted platform for selling used laptops, desktops, and mobile phones with instant cash payment and free doorstep pickup. Built with Next.js 14, React 18, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, SSR)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [ShadCN/UI](https://ui.shadcn.com/)
- **Backend & Auth**: [Supabase](https://supabase.com/)
- **State & Data**: React Query (TanStack), React Hook Form, Zod

## Getting Started

### Environment Setup

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://jwjditjqyojeyjntsvyh.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable__KwYIH78RvLwLOoRoHyobA_8M1-OuRk
```

Use these same values in the hosting environment before rebuilding. Remove any old `NEXT_PUBLIC_SUPABASE_ANON_KEY` override. This checkout is linked to **findusedstore** (`jwjditjqyojeyjntsvyh`). Its schema, device catalog, storage buckets, guest booking functions, and admin role have been migrated. Auth uses `https://findused.in` and the redirect allowlist in `supabase/config.toml`.

The existing verified `admin@findused.in` account has full application admin access at `/admin/login` (also `/admin`). Its existing password is unchanged. Admin permissions are enforced through database roles and row-level security; the browser uses only the publishable key.

For subsequent migrations with Supabase CLI 3:

```bash
npx supabase db push --remote --dry-run
npx supabase db push --remote
npx supabase db query --remote --file supabase/tests/findused-smoke.sql
```

The smoke test rolls back every test record and checks guest submissions, customer privacy, and admin management permissions. The deployed `generate-blog` Edge Function requires a `GEMINI_API_KEY` in Supabase Edge Function secrets for AI article generation; ordinary blog editing and publishing do not need it.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
npm run start
```

### FindUsed domain rollout

The canonical site origin is `https://findused.in`. Connect `findused.in` and
`www.findused.in` to the hosting project and configure their DNS there before
deploying. Keep the previous domains attached so the configured permanent
redirects can send their existing paths to the new domain.

Apply the Auth Site URL and redirect allowlist from `supabase/config.toml` to
the hosted Supabase project. After deployment, verify `/robots.txt` and
`/sitemap.xml`, and submit the new sitemap in the site's search console.
Existing contact email addresses remain in place until a replacement mailbox
is provided.

### Image optimization

Run `npm run images:optimize` for new local raster assets and `npm run images:check` to verify WebP formats, transparency, and image references. The size report is saved in `docs/image-optimization.json`. Hero images include mobile variants; admin raster uploads are resized and converted to WebP before Storage upload. SVGs and the ICO favicon retain their native formats. Supported external raster images use the Next.js optimizer; custom external hosts render directly for compatibility.
