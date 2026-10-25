# Fractnova Technologies — React static website

Responsive one-page React + Vite website with charcoal/off-white styling, mobile navigation, Java services, offshore delivery model, company overview, and project enquiry CTA. The copy explicitly positions Fractnova as India-based and serving US/global clients; it does not claim a US branch.

## Required before launch
1. Edit `src/config.js` and replace `REPLACE_WITH_OFFICIAL_BUSINESS_EMAIL`, `REPLACE_WITH_OFFICIAL_BUSINESS_PHONE` and `https://YOUR-DOMAIN.example`.
2. Replace the placeholder domain in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.
3. Add a real `public/og-image.jpg` social sharing image or update/remove that metadata.
4. The hero photo is local (`public/images/team.jpg`, cropped from a phone photo — replace with the original high-resolution file if available). The delivery-model photo loads from Unsplash; confirm licensing or replace it.
5. Confirm all company/service claims and legal details. Add a privacy policy if analytics, cookies, or data collection are introduced.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to Netlify, Vercel, or AWS S3 + CloudFront. No backend/database is needed for this static brochure site.

## Important contact note
The contact CTA opens the visitor's email app via `mailto:` once an official email is configured. It does not send form submissions to a server or CRM. If you need direct form submission, connect a trusted form service or backend before launch.

This ZIP is a production-oriented source package, not a live deployment. Configure the real domain/email, run the build, and test the deployed site on desktop and mobile before publishing.
