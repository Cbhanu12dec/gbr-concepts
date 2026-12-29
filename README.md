# gbr-concepts

Website for GBR Concepts LLC, built with React, React Router and Vite.

## Run it

Needs Node.js 20.19 or newer.

    npm install
    npm run dev       # local site at http://localhost:5173
    npm run build     # production files in dist/

## Edit it

- `src/site.config.js`: email, phone, address and job openings. Empty values are hidden.
- `src/pages/Privacy.jsx`, `src/pages/Terms.jsx`: legal pages. Update `legalUpdated` in the config when they change.
- `src/data/services.js`: the services listed on the Services page.
- `src/pages/`: the text of each page.
- `src/components/`: menu, footer, animated hero, slider, form.
- `src/styles.css`: colours and layout.

## Host it

Build command `npm run build`, output folder `dist`. The build writes one HTML file per page plus `404.html` and
`sitemap.xml`. To add a page, add its route in `src/main.jsx`, its details in `src/data/pages.js` and a line in
`public/_redirects`.

## Contact form

Messages go through Netlify Forms. In Netlify, turn on form detection under Forms, redeploy, then add an
email notification for the `contact` form. Until detection is on, the form opens the visitor's email app instead.

## Staff letters

`/staff/letters` makes offer letters, agreements and other letters on the company letterhead. It needs a password:
set `STAFF_PASSWORD` (12 characters or more) in Netlify under Environment variables, then redeploy. Until then it stays closed.
Edit `staff/letters.html`, run `npm run letters`, and commit both files.
Nothing typed into a letter leaves the browser.
