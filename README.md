# Training requests

A bilingual (Arabic / English) Next.js site for requesting training courses.

    npm install
    npm run dev

Then open http://localhost:3000

- `/` – the employee fills in the request, signs the pledge, and the manager signs.
- `/training` – the training department reviews, signs, and approves or rejects.
- `/requests` – the employee sees the decision, the fingerprint exemption and the certificate.
- `/calendar` – the 2027 calendar, Gregorian and Hijri.
- `/certificate/[id]` – the printable certificate.

The 2027 Hijri dates (Umm al-Qura) come from the Islamic Network API and are saved in `lib/hijri-2027.json`. To download them again: `node scripts/fetch-hijri.mjs 2027`

This is a prototype. Requests are saved in the browser only (localStorage), there is no login, and all sample data is made up.

# Training
