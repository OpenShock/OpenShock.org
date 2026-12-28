# Hardware storefront prototype

The main directory at `/buy` uses [public seller profiles](vendors.json) migrated from the OpenShock Wiki. Keep seller IDs stable for links from the Wiki. These profiles contain no inventory counts or prices.

Run `pnpm dev` and open `/buy/demo`. All six sample vendors are fictional. The checkout dialog simulates a single seller handoff. An inquiry copies text for the buyer. Neither flow sends an order. The real vendor directory remains linked.

## Seller workflow

Run `node catalog/build-editor.mjs`. Open `catalog/pages/index.html` directly or publish the contents of `catalog/pages` to a separate GitHub Pages site for the editor. There is no automatic deployment. The editor works offline with files and can also import a public GitHub repository on request.

Copy the contents of [vendor-template](vendor-template/) to a public repository. Download the edited catalog, try it with **Preview catalog file** on the storefront, then commit it as `catalog.json` on main. The included GitHub Action validates it on push. Only publish public product data.

## Registering a seller

Replace a fixture in [registry.json](registry.json) with an entry like `{"name":"Fjord Labs","repo":"owner/repository"}`. Use a unique name matching the catalog. Stock changes, pauses, prices and shipping destinations only require updating the seller's file.

The browser polls `/api/catalog` every minute. The endpoint checks registered sources on demand every five minutes per running instance. GitHub may also cache files. The last valid response survives a failed refresh in memory only. The storefront disables listings after 30 minutes without a successful refresh and hides them after 24 hours. A cold instance has no fallback. The seller must confirm availability at checkout.

This draft uses English and EUR. Before enabling real purchases, review seller destinations and replace the simulated handoff with approved seller links.
