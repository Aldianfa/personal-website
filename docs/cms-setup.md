# CMS Setup Guide (`/admin`)

The built-in CMS manages **Projects** (`/work`, `/work/:slug`) and **Technologies** directly through Supabase Auth, RLS, and Supabase Storage.

## One-time Supabase Setup

1. **Run the SQL migrations**
   - Open your Supabase Dashboard → **SQL Editor**.
   - Paste and run [cms-setup.sql](sql/cms-setup.sql) (Projects, Technologies & Storage).
   - Paste and run [about-cms-setup.sql](sql/about-cms-setup.sql) (Work Experience, Education, Awards & Tech Stack for `/about`, with initial seed data).
   - Paste and run [site-settings-cms-setup.sql](sql/site-settings-cms-setup.sql) (CV/Resume PDF upload bucket & Contact/Social links).
   - *(Optional)* To lock admin writes to your exact email address, edit the `is_cms_admin()` function in the script before running it.

2. **Create your admin account & lock down sign-ups**
   - Go to **Authentication → Providers → Email** and turn **off** *Allow new users to sign up* (so no one else can register).
   - Go to **Authentication → Users → Add user → Create new user** and create your admin email + password (check *Auto Confirm User*).

3. **Open the CMS**
   - Navigate to `/admin` in your app and sign in with the credentials you just created.

## Storage Bucket, Gallery & Multi-Language

Uploaded project images are stored in the public `portfolio-media` bucket under `projects/`. Max file size is **5 MB** per image (`JPG`, `PNG`, `WebP`, `GIF`, `AVIF`). Each project supports multiple gallery images (stored in `projects.gallery_images`, with the first image automatically synced to `projects.cover_image`) and displays an auto-slider on `/work` and `/work/:slug`.

Project content also supports **English (default)** and **Bahasa Indonesia** via `projects.translations` (`{"id": {...}}`). Empty Indonesian fields automatically fall back to the English default.
