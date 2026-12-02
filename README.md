<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/520078ac-9b07-45ad-b750-5db37ece46ee

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## Admin panel (Vercel)

Sadržaj sajta (tekstovi, naslovi, slike i snimci) uređuje se na `/#/admin`
ili preko dugmeta **Admin prijava** u dnu sajta.

- Serverski dio: `api/sparta.ts` (Vercel Function), rute su u `vercel.json`.
- Podaci i fajlovi se čuvaju u **Vercel Blob** (Public) storage-u povezanom sa projektom.
- Prva prijava pravi admin nalog. Zaboravljena lozinka: u Vercel → Storage → Blob
  obrišite fajl `private/admin-account-….json` i prijavite se ponovo (pravi se novi nalog).
- Svako čuvanje pravi rezervnu kopiju u `backups/` (čuva se zadnjih 15).
- Bez sačuvanog sadržaja sajt prikazuje podrazumijevani tekst iz `src/data/spartaData.ts`.
