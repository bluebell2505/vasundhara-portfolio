# Vasundhara portfolio (Next.js 14)
1. `npm install && npm run dev`
2. Images: hero `public/images/1.jpg`..`9.jpg`, about `public/images/about.jpg`, projects `public/images/projects/`, highlights `public/images/highlights/<slug>.jpg` (missing ones show gradients).
3. Content: `data/projects.json` (work) and `data/content.json` (skills, experience, about, highlights, contact).
4. Contact form: create a Google Sheet, open Extensions > Apps Script, paste `google-apps-script.gs` (set SECRET), deploy as a Web app (access: Anyone), then copy `.env.example` to `.env.local` and fill the URL + secret. Each submission is appended to the sheet and emailed to you. Add the same env vars in your host (e.g. Vercel).
Routes: `/`, `/work`, `/work/<slug>`, `/highlights`, `/highlights/<slug>`.
