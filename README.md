# DRIZE — React agency website

A polished, responsive React/Vite landing page for a premium digital marketing and growth studio.

## Run locally

```bash
npm install
npm run dev
```

Create a production bundle with:

```bash
npm run build
```

## Contact form

The form works immediately as a front-end confirmation flow. To send leads to your CRM, serverless function, or automation tool, define `VITE_CONTACT_ENDPOINT` in a `.env` file. DRIZE will POST the submitted `name`, `email`, and `project` fields as JSON to that URL.
