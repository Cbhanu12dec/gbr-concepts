# gbr-concepts

Website for GBR Concepts LLC, built with React, React Router and Vite.

## Run it

Needs Node.js 20.19 or newer.

    npm install
    npm run dev       # local site at http://localhost:5173
    npm run build     # production files in dist/

## Edit it

- `src/site.config.js`: email, phone, address and job openings. Empty values are hidden.
- `src/data/services.js`: the services listed on the Services page.
- `src/pages/`: the text of each page.
- `src/components/`: menu, footer, animated hero, slider, form.
- `src/styles.css`: colours and layout.

## Host it

Build command `npm run build`, output folder `dist`. Every address must fall back to `index.html`;
`public/_redirects` (Netlify) and `vercel.json` (Vercel) already do this.

## Contact form

Messages go through Netlify Forms. In Netlify, turn on form detection under Forms, redeploy, then add an
email notification for the `contact` form. Until detection is on, the form opens the visitor's email app instead.
