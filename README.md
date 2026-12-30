# Training requests

A bilingual (Arabic / English) Next.js site for requesting training courses.

    npm install
    npm run dev

Before the first run, create `.env.local` with the Supabase address and publishable key. Never commit this file:

    NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key

Then open http://localhost:3000

- `/` – start page with two buttons: the applicant's site and the training department's site.
- `/request` – the employee fills in the request, signs the pledge, and the manager signs.
- `/training` – the training department's own site, with its own sign-in at `/training/login`. Staff review, sign, and approve or reject. Only the start page links to it.
- `/requests` – the employee sees the decision, the fingerprint exemption and the certificate.
- `/profile` – name and profile photo. Only the person and their manager can see the photo.
- `/team` – a manager sees the employees linked to them.
- `/training/people` – training staff choose each employee's manager.
- `/calendar` – the 2027 calendar, Gregorian and Hijri.
- `/certificate/[id]` – the printable certificate.

The 2027 Hijri dates (Umm al-Qura) come from the Islamic Network API and are saved in `lib/hijri-2027.json`. To download them again: `node scripts/fetch-hijri.mjs 2027`

Courses and requests are saved in Supabase, in the tables `courses` and `requests`. People sign in with an email and password. Employees see their own requests only. Accounts listed in the table `training_staff` see and decide all requests.

Names are in the table `profiles`, managers in `employee_managers`, and photos in the private storage bucket `profile-photos`.

This is a prototype. Use made-up data only.

# Training
