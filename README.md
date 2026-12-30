# NS Thrifts

A shoe-only thrift storefront built with the Next.js App Router and TypeScript. The site exports to `out/`. Customers browse individual pairs and contact the store through WhatsApp. Staff confirm availability, delivery, and payment in the conversation.

## Manage the drop

1. Photograph the actual pair from the side, above, underneath, and close up on any damage. Add the images to `public/products/`. Use a new filename when a photo changes.
2. Open `content/products.csv` in a spreadsheet. Duplicate a row, give the pair a permanent unique ID, and fill in its name, category, EU size, numeric price, condition, and wear notes. The row order sets the featured order. New category and size values automatically appear in the filters.
3. Put image filenames in the `photos` cell, separated by a vertical bar, for example `runner-side.webp|runner-sole.webp`. The first image is the cover. WebP, AVIF, PNG, and JPEG are supported. Save the file as UTF-8 CSV.
4. Set `status` to `available` when the pair is ready to sell, `reserved` while holding it, and `sold` when the sale closes. Preserve its row and ID so old links show the latest published status. Use `sample` for illustrative listings.
5. Commit the photos and CSV together. With Git connected to Vercel, open the branch preview, check the pair, and merge to the production branch to publish. The build checks for duplicate IDs, invalid prices and sizes, and missing images before it can replace the live deployment.

The four initial pairs use generated product images and illustrative prices and wear notes. Replace those rows and photos with actual inventory for the first sale. The hero image is generated editorial artwork. The black and white logos and app icons come from the supplied NS asset pack.

### Shop page and collections

The catalogue lives at `/products/`. Keep `category` for the shoe style, such as Runners or Court. In the optional `collections` column, enter `football`, `skechers-slip-ons`, `joggers`, or `ladies` to include the pair in a shop collection. Separate multiple values with a vertical bar, for example `skechers-slip-ons|ladies`. A blank cell leaves the pair in All pairs. To share a collection, tap its tile and copy the address from your browser, for example `/products/football/`.

Shoppers can search above the category tiles and choose a size from the sticky toolbar. The Categories menu switches collections while keeping the search, size, condition, availability, sale, and sort selections. Shoe style applies within the currently selected collection.

### Grade shoe condition

Enter a whole number in the optional `conditionRating` column. Use **5** for like new, **4** for very good with light wear, **3** for good with visible wear, **2** for well worn, and **1** for heavy wear. The card and detail page show the seller’s stars alongside the existing `condition` text. Keep specific scuffs, repairs, and sole wear in `notes` and show them in the photos. A blank grade shows the condition text. Minimum-star filters include only pairs graded at or above the selected level.

## Change the WhatsApp number

Edit `whatsappNumber` in `content/store.json` and redeploy. Use the international number with country code. Every contact and purchase link reads this setting. The same file sets the currency and printed drop number. The current currency is PKR.

Each available pair opens a WhatsApp draft with its name, ID, EU size, price, and shareable URL. The customer presses Send. The store confirms stock before payment. Saved pairs stay in the customer’s browser.

## Sale prices and promo codes

- For a **sale on one pair**, leave the regular price in `price` and enter the lower whole-rupee amount in `salePrice` in `content/products.csv`. For example, enter `4200` and `3800`. The catalogue shows both prices, sorts by the sale price, and sends that price to WhatsApp. Clear `salePrice` to end the sale.
- For a **promo code**, edit `content/promotions.json`. Set `kind` to `percent` for a whole percentage from 1 to 99, or `fixed` for a whole PKR amount. Set `enabled` to `true` to offer the code, or `false` to end it. Use a unique code of 3 to 24 characters made from letters, digits, hyphens, and underscores. Start the code with a letter or digit. Both example codes start disabled.
- Publish the change through the usual deploy. Shoppers can enter one code on an available, regular-priced pair. The site treats upper- and lowercase entries alike, rounds percentage savings to the nearest rupee, and keeps the total positive.
- Promo codes are public offers in the static site. Confirm the current price, code, stock, and delivery in WhatsApp before accepting payment. The draft includes the applied code, original price, savings, and quoted pair total.

## Send one link per pair

Open the pair and select **Copy pair link**. The address, such as `/pairs/NS-001/`, opens directly from WhatsApp and works on return visits. On a custom domain, set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin before building to use that domain in link previews. Vercel deployments can use the production project URL automatically.

For each live listing, photograph both shoes, heel counters, outsole tread, the size tag, and visible flaws. Put all filenames in `photos` and matching captions in `photoLabels`, separated by a vertical bar. The build generates small WebP thumbnails and browsing previews. Tapping the main photo opens the original for close inspection. After adding photos during local development, rerun `npm run predev` to refresh previews.

Put MP4 or WebM inspection clips alongside the photos in `public/products/`. The existing `video` cell accepts one filename or several, for example `walkaround.mp4|heel-detail.mp4`. Optional `videoLabels` use the same order, for example `Full pair|Heel wear`. A silent H.264 MP4 works well for an inspection clip. Include important wear details in the listing text. The first sample uses an illustrative photo reel.

## Sizes and fit

Enter the EU size in `sizeEU`. Use `sizeUK`, `sizePK`, `sizeUSMen`, and `sizeUSWomen` for the values you can verify from the size tag or that model’s brand chart. Leave unknown values blank. The storefront shows them as unconfirmed. For `sizePK`, confirm the numbering convention used for the pair. Enter the measured removable-insole length in `insoleCm`.

Customers can filter inventory and request one matching-pair alert in their preferred system. The size guide in the filters and on every pair page has a comparison table and measuring instructions. The table uses a selected adult Nike reference and UK-style PK numbering. Product-specific values take precedence. [Nike adult footwear chart](https://www.nike.com/gb/size-fit/mens-footwear) · [Pakistani retailer using PK/UK sizing](https://wahjee.com/pages/size-guide) · [Pakistani retailer using EU/PK sizing](https://fitfootwear.pk/pages/size-guide)

Publish a status change promptly after a hold or sale. The update takes effect on the next successful deployment. Old shared pages remain accessible and sold or reserved pairs can recommend available pairs in the same EU size.

## Visits and follow-up

The `location` block in `content/store.json` drives the embedded map and the external map link. Its initial pin marks the F-8 neighbourhood in Islamabad. To show the shop entrance, replace both coordinates, fill in the street address, set `approximate` to `false`, and redeploy.

The size alert opens a WhatsApp draft asking for **one** matching-pair update. When the buyer sends it, label the chat with the requested size and system in WhatsApp Business. On a matching drop, send the new pair link and remove the label. Remove it immediately for a STOP reply. The seller handles this list manually. An order inquiry and a saved heart carry no subscription. [Meta’s opt-in and opt-out guidance](https://en-gb.facebook.com/business/learn/lessons/whatsapp-business-policy-compliance?locale=en_GB)

## Research behind the follow-up experience

| Finding | Store decision |
| --- | --- |
| Marketplace guidance recommends multiple product angles, close-ups of flaws, and video for details that are hard to convey in stills. | Keep labelled photos, measured fit, written wear notes, and tap-to-play video on one permanent pair page. [eBay listing guidance](https://www.ebay.com/sellercenter/listings/create-listings) · [eBay video guidance](https://www.ebay.com/sellercenter/listings/seller-uploaded-videos) |
| Shoppers reaching a discontinued product need a relevant next step. A one-of-one thrift pair may never restock. | Keep the sold page, show genuinely available same-size alternatives, and offer a request for the next size match. [Baymard’s out-of-stock research](https://baymard.com/research-articles/handling-out-of-stock-products) |
| Account requirements can interrupt product saving. | The same guest shortlist works from the catalog and from a seller-shared link on the same browser. [Baymard product-page research](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux) |

To evaluate the changes, compare the share of product chats asking for already-listed information before and after sharing pair pages. For size requests, count matching updates sent and purchases from those replies. Track counts by drop in the seller’s existing spreadsheet. Actual customer behaviour will establish which changes help this store.

## Run and deploy

Use Node 24 and npm. Install with `npm ci`, then run `npm run dev`. For a release, run `npm run lint`, `npm run build`, and `npm start` to serve the static result locally. Use `npm run typecheck` for a separate TypeScript check.

Import the repository into the store’s Vercel team, select the Next.js preset, and keep the project root at the repository root. The build command is `npm run build`. For generic static hosting, publish the contents of `out/`. A commercial store needs a Vercel plan that permits commercial use. [Vercel Git deployments](https://vercel.com/docs/git) · [Vercel pricing](https://vercel.com/pricing)

## Research and design decisions

| Observation | Decision for NS Thrifts |
| --- | --- |
| Vartia’s shoe listings surface category, size, condition, price, and stock. | Each pair has a size chip, wear notes, stable ID, and its own WhatsApp inquiry. The shop confirms shipping and payment manually. [Vartia product example](https://vartia.shop/products/xHXEzKAHtrwPmyx4tsYy) |
| GOAT distinguishes new drops and archival collections. Depop offers discovery by style alongside search. | Four collection links lead into the same catalogue. Search also accepts sizes and item IDs. [GOAT](https://www.goat.com/sneakers) · [Depop](https://www.depop.com/) |
| Beyond Retro presents secondhand clothing through styled editorial photography. | A worn-on-foot campaign image establishes the look. Consistent side-profile product images let customers compare shapes. The owner can add sole and wear close-ups to each pair. [Beyond Retro](https://www.beyondretro.com/) |
| Fit is an early elimination criterion in apparel browsing. | EU sizes appear directly on the cards and in a catalog filter. The ordering guide invites customers to request an insole measurement. [Baymard apparel UX research](https://baymard.com/research-articles/apparel-ecommerce-ux-research-launch) |
| WhatsApp supports prefilled, recipient-specific links. | One customer action carries the exact pair into a conversation, with the same destination used across the store. [WhatsApp click to chat](https://faq.whatsapp.com/5913398998672934) |

The on-foot campaign, orange headline accent, and lime selection states carry the storefront’s visual identity. The homepage leads into the category grid and up to four available pairs. The campaign entrance, collection changes, and gallery interactions respect reduced-motion preferences.

## Why a repository-backed catalog

For a small manually maintained drop, a CSV and a photo folder give the owner one inventory workflow, version history, and an inspectable preview. GitHub supports browser-based editing. The owner can also edit the CSV in a spreadsheet and upload it. Vercel rebuilds on Git changes. A hosted CMS would add another account and publishing integration. A public online spreadsheet fetched by shoppers would add a runtime dependency and a second source to keep in sync. [GitHub file editing](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) · [Vercel Git integration](https://vercel.com/docs/git)

The server component reads and validates the catalog at build time. The catalog and product dialog handle browser interactions. Images and fonts ship with the site. A static export serves the same release from any static CDN. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

