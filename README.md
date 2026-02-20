# PrimeScape Utah (Next.js website)

High-end, business-ready landscaping website for a student project.

## Pages
- `/` Home
- `/services`
- `/portfolio` (before/after slider)
- `/estimate` (intake form → Google Sheets)
- `/contact`

## Run locally
```bash
npm i
npm run dev
```
Open http://localhost:3000

## Google Sheets lead capture (Estimator)
The estimate form submits to `POST /api/lead`, which appends a row to a Google Sheet using a **Google service account**.

### 1) Create the Google Sheet
Create a sheet with a tab named **Leads** (or set `GOOGLE_SHEETS_TAB`).

Recommended header row:

| timestamp | name | phone | email | address | services | budgetBand | timeline | details | source |

### 2) Create a service account + share the sheet
- Google Cloud Console → create a Project
- Enable **Google Sheets API**
- Create a **Service Account**
- Create a key (JSON)
- Share your Google Sheet with the service account email (Editor)

### 3) Set environment variables
Create a `.env.local` in the project root:

```bash
GOOGLE_SHEETS_ID="your_sheet_id_here"
GOOGLE_SHEETS_TAB="Leads"
GOOGLE_SERVICE_ACCOUNT_EMAIL="xxxxx@xxxxx.iam.gserviceaccount.com"
# IMPORTANT: keep the newlines escaped (\n) when pasting into env files
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### Notes
- This project intentionally does **not** show automated pricing yet.
- Photo uploads are not implemented (you can paste photo links into the Details field).

## Customize content
- `src/lib/content.ts` (services + portfolio case studies)
- `src/lib/brand.ts` (name, phone, email)
- `public/portfolio/*` (replace placeholder images)
