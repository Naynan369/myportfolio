# Samuel Z. Tadesse portfolio

A portfolio for software development and data analysis, built with Next.js and React. Includes nine project case studies, English and Italian pages, and separate frontend developer and data analyst CVs.

[View the portfolio](https://myportfolio-7g53.vercel.app)

## Run locally

Use the Node.js version in `.nvmrc` (24.22.0).

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production preview, run `npm run build` followed by `npm start`.

## Checks

```bash
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

GitHub Actions runs these checks for pushes and pull requests to `main`. Browser tests use port 3101 and a local translation fixture, so they need no Google API key or external translation requests. Install browser system dependencies if Playwright requests them.

## Edit the site

- Project descriptions, links and images: `lib/projects.js`.
- English and Italian text: `lib/i18n.js` and `lib/projectTranslations.js`.
- Layout and styling: `components/`, `pages/` and `styles/globals.css`.
- Portrait and screenshots: `public/assets/`.
- Role-specific PDF downloads are in `public/` and mapped in `lib/resumeFiles.js`. The homepage offers both roles in the current language. The résumé page offers English and Italian PDFs for each role.
- Public domain and sitemap paths: `lib/site.js`.

Keep pull request descriptions focused on the change and the checks performed. A short template is included in `.github/pull_request_template.md`.

## Italian translation

The site includes Italian fallback text. To enable automatic translation, set `GOOGLE_TRANSLATE_API_KEY` in `.env.local` or the Vercel environment settings. The key stays on the server; if translation fails, the fallback remains available.

Use [Google Cloud Translation Basic](https://docs.cloud.google.com/translate/docs/overview) and follow its [setup instructions](https://docs.cloud.google.com/translate/docs/setup). Keep the included Google attribution and translation markup. Google requires billing; use a quota to control usage. The CV and static chart images are not sent for translation.

## Deployment

Vercel creates a preview for each pull request. Merging into `main` updates the live site after a successful build. Use the Next.js preset and `npm run build`.

The site supports light and dark themes, respects reduced motion preferences, and serves `/sitemap.xml` and `/robots.txt`.

## Data and image credits

- **JWST Galaxy Recovery:** the cover is the analysis project’s `outputs/paired_recovery/paired-dev-v7/paired_example.png`, showing a development example of galaxy insertion. The recovery chart and CSV come from the completed pilot of 120 trials. The results do not establish agreement within five percentage points. Observations are from NASA, ESA and CSA through MAST at STScI. The code repository requires access.
- **Retail analysis:** The English and Italian figures show all five baseline RFM segments, net revenue by verified product code, and monthly net revenue through 9 December 2011. Both figures and the downloadable segment transition matrix come from the same notebook run. The data are Daqing Chen’s Online Retail II, UCI, CC BY 4.0. [Analysis repository](https://github.com/Naynan369/Ecommerce) · [Source data](https://archive.ics.uci.edu/dataset/502/online+retail+ii).
- **Background photos:** [Fili Santillán](https://unsplash.com/photos/a-computer-screen-with-a-bunch-of-code-on-it-1HCb2gPk3ik) and [Stephen Dawson](https://unsplash.com/photos/turned-on-monitoring-screen-qwtCeJ5cLYs), via Unsplash.
- **Font:** Space Grotesk, under the included [SIL Open Font License](public/assets/fonts/OFL-LICENSE.txt).

Pantry is a local grocery replacement prototype with requirement checks, explained alternatives and saved shopper choices. Its case study includes local screenshots and a walkthrough request link. The frontend CV features Evently, Pantry and Habesha Brokers. The analyst CV features E-commerce Analytics and JWST Galaxy Recovery.
