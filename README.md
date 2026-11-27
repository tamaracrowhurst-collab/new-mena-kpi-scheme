# YPO MENA · FY26-27 KPI Scorecard

Dashboard of the FY26-27 Regional Chapter KPI Scheme for the 27 MENA chapters. Click a chapter to open its KPI scorecard; each scorecard has a **Download Word** button that exports it as a .docx.

Data is not live: it is updated by hand in `src/ScoreCard.jsx` (last update 27/11/2026).

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

## Deploy

Push to GitHub, then import the repo in Vercel (or Netlify). The framework preset is **Vite**: build command `npm run build`, output directory `dist`. No other settings needed.

## Updating the data

Everything lives in `src/ScoreCard.jsx`:

- `LAST_UPDATED`: the date shown in the header and on exports.
- `CHAPTERS`: one entry per chapter. `kpis` holds the points for each KPI (`null` = pending), `raw` holds the comment shown next to it, and `totalScore` is the sum of the points.
- `KPI_META`: KPI wording, points and maximums, following the scheme.

Comments typed on the dashboard are stored in that browser only (localStorage) and are included in the Word export.

## Sources for the 27/11/2026 update

| KPI | Source |
|---|---|
| Chapter commitments | Salesforce report "Chapter Commitments by # Met" |
| Health status, forum trained, game plan | Salesforce report "Chapter Health Metrics – Overall Rankings" |
| Engagement | Member export, "YPO Engagement Rating" (Highly Engaged + Engaged) |
| Open chapter events | Salesforce report "COR – Approved Regional Events" (events already held; host and co-host credited) |
| Under 40 | Salesforce report "New Members w/ R. C. by Region" |
| MENA Mastery | MENA Mastery registration dashboard (registrations as of 17 Nov) |
| GLC (comments only) | GLC 2027 registration dashboard (as of 23 Nov) |
| Playbook, RC/RD visits | Manual |
