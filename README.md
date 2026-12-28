# Karbel Çelik

Single-page company site built with React and Vite, hosted on Firebase Hosting.

## Develop

Requires Node 22.12 or newer.

    npm install
    npm start          # local dev server
    npm run build      # production build into build/
    npm run preview    # serve the production build

## Deploy

Pushing to `master` builds and publishes the site through GitHub Actions.
Pull requests get a temporary preview URL.

## Google Analytics

Create a GA4 property and add its measurement ID to a `.env` file:

    VITE_GA_ID=G-XXXXXXXXXX

## Content

- Gallery photos: `public/assets/`, listed in `src/data/ImageData.js`
- Services and their photos: `src/data/ServiceData.js`
- Contact details: `src/components/Contact/Contact.jsx`
