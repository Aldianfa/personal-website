# CMS Setup Guide (`/admin`)

The built-in CMS manages **Projects** (`/work`, `/work/:slug`) and **Technologies** directly through Supabase Auth, RLS, and Supabase Storage.

## One-time Supabase Setup

1. **Run the SQL migration**
   - Open your Supabase Dashboard → **SQL Editor**.
   - Paste and run [cms-setup.sql](sql/cms-setup.sql).
   - *(Optional)* To lock admin writes to your exact email address, edit the `is_cms_admin()` function in the script before running it.

2. **Create your admin account & lock down sign-ups**
   - Go to **Authentication → Providers → Email** and turn **off** *Allow new users to sign up* (so no one else can register).
   - Go to **Authentication → Users → Add user → Create new user** and create your admin email + password (check *Auto Confirm User*).

3. **Open the CMS**
   - Navigate to `/admin` in your app and sign in with the credentials you just created.

## Storage Bucket & Gallery

Uploaded project images are stored in the public `portfolio-media` bucket under `projects/`. Max file size is **5 MB** per image (`JPG`, `PNG`, `WebP`, `GIF`, `AVIF`). Each project supports multiple gallery images (stored in `projects.gallery_images`, with the first image automatically synced to `projects.cover_image`) and displays an auto-slider on `/work` and `/work/:slug`. You can also add external image URLs directly in the editor.
