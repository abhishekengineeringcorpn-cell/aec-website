# Abhishek Engineering Corporation — Website + Admin

Static site (HTML/CSS/JS, no build step). Content lives in Supabase; the owner edits everything at `/admin/`.

## Files
- `index.html` — public website (`assets/css/site.css`, `assets/js/*`)
- `admin/index.html` — owner admin panel
- `assets/js/config.js` — **paste your Supabase URL + anon key here**
- `supabase/schema.sql` — database, security rules and image storage (run once)
- `index.template.html`, `site.template.css` — sources used to assemble the final files (ignore)

## Go live on GitHub Pages (free, no domain needed)
1. Supabase (supabase.com): create a project, run `supabase/schema.sql` in the SQL Editor, add the admin user (Authentication -> Users, tick Auto Confirm), turn OFF "Allow new users to sign up", then paste Project URL + anon key into `assets/js/config.js`.
2. Push this folder to a GitHub repo (see commands in the chat hand-off).
3. GitHub repo -> Settings -> Pages -> Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` -> Save.
4. Site URL will be `https://YOUR-USER.github.io/REPO-NAME/` and admin `https://YOUR-USER.github.io/REPO-NAME/admin/`.
5. Supabase -> Authentication -> URL Configuration: Site URL `https://YOUR-USER.github.io`, Redirect URL `https://YOUR-USER.github.io/REPO-NAME/admin/`.
6. Open the admin, sign in, press Save & Publish once, re-upload product/gallery photos, change the password.

Until `config.js` is filled the site runs in preview mode (edits saved only in that browser).

## Notes
- Product/gallery default pictures are linked from the old Lovable site; re-upload them via the admin.
- Only the admin email can write content; enforced by database rules, not the page.
- Supabase free projects pause after ~1 week with no activity; a restore button appears in the Supabase dashboard.
- `vercel.json` is only needed if you ever host on Vercel; GitHub Pages ignores it.
