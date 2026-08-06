# Garage Invoice Generator

A polished Next.js take-home project that turns a public Garage marketplace listing into a board-ready, downloadable PDF invoice.

## What it does

- Accepts current Garage URLs (`/listing/{title}-{uuid}`), the assignment's shorter `/listing/{uuid}` format, or a bare listing UUID.
- Retrieves live listing details through a same-origin Next.js route, avoiding Garage's browser CORS restriction.
- Validates the pasted listing URL, generates the invoice, and starts the PDF download in one step with inline success or error feedback.
- Generates a multi-page, server-rendered invoice with the listing photo, price, full seller description, and structured vehicle specifications. The first-page facts adapt to the vehicle type—for example aerial length for ladders, tank capacity for tenders, and engine hours for ambulances.
- Handles malformed URLs, missing listings, API timeouts, missing prices, and unavailable images without breaking the flow.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and paste a Garage listing URL. No environment variables are required.

Useful checks:

```bash
npm test
npm run lint
npm run check
npm run build
```

The invoice tests render a real PDF from a deterministic listing fixture, parse every page, verify Letter dimensions and required content, guard all pages against clipping, confirm an image is embedded, and rasterize page one to check its visual density and brand color balance. A position snapshot catches unintended layout shifts.

## Major design choices

- **A focused interface:** the page asks for one URL and uses the same submission to validate, generate, and download the PDF without an intermediate review step.
- **Server-side Garage requests:** Next.js routes fetch Garage's public API so browser CORS rules do not affect the experience and raw upstream data is not trusted directly by the UI.
- **A normalized listing model:** API fields are reduced to invoice-safe data, while Garage's attribute UUIDs are mapped centrally into readable specifications with consistent units and labels.
- **A deliberate PDF hierarchy:** the first page contains the truck, headline facts, pricing table, and total. Specifications begin on page two with explicit clearance from their grid, followed by the complete listing description.
- **Layout-aware tests:** tests validate content, page size, printable bounds, section separation, heading clearance, image presence, brand-color balance, and a first-page position snapshot.

## Architecture

- `GET /api/listings/[id]` validates the UUID, calls `https://api.shopgarage.com/listings/{id}` on the server, and returns a deliberately normalized subset of the response.
- `GET /api/invoices/[id]` fetches the listing again so invoice data cannot be altered by the browser, optionally embeds the first listing image, and renders the PDF with `@react-pdf/renderer`.
- Both upstream calls use timeouts and no-store caching because price and listing status can change.
- The generated invoice uses live listing data; final availability and transaction terms remain in Garage's purchase flow.

## Deploy

The app is ready for Vercel's standard Next.js deployment. Import the repository in Vercel and deploy with the default settings; there are no secrets to configure.

## Sample listing

`https://www.shopgarage.com/listing/2025-MidWest-Freightliner-4x4-Pumper-f0aafdcc-73b1-4cd0-bc14-36f1a722df30`
