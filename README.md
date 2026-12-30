# SUPPLYHUB BY — MVP starter

B2B marketplace starter for Belarus: supplier discovery, category catalogue and buyer/supplier lead intake.

## Included
- Responsive Russian-language landing page and catalogue.
- Search and category filtering.
- Quote-request form UI (demo mode until API is connected).
- Cloudflare Worker endpoint for validated lead intake.
- D1 schema for leads, suppliers and products.

## Local preview
Open `index.html` in a browser. The form is intentionally in demo mode and does not transmit or store personal data.

## Cloudflare deployment (after repository setup)
1. Create a separate GitHub repository named `supplyhub-by`.
2. Upload these files to its root.
3. In Cloudflare Pages, connect the new repository; build command can be empty, output directory `/`.
4. Create a D1 database named `supplyhub-by-db`.
5. Replace `database_id` in `backend/wrangler.toml.example`, save as `backend/wrangler.toml`, and deploy the Worker from the `backend` directory.
6. Set `ALLOWED_ORIGIN` to the exact Pages URL. Bind D1 as `DB`.
7. Update `app.js` to POST to the Worker `/api/leads` endpoint. Do this only after the Worker URL and Pages domain are known.
8. Add Telegram notification after confirming the bot and chat ID. Keep the bot token in a Worker secret, never in frontend code.

## Important
- No supplier has been represented as a confirmed partner.
- Demo catalogue entries are category placeholders, not real offers, stock or prices.
- Do not publish supplier logos, product images, prices or descriptions without permission and verification.
- Do not collect customer data in production until the operator, privacy notice, retention and deletion process are configured.
- The current form is demo-only; it does not send anything.