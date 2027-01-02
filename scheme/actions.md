# DataDoe Actions

Actions let AI agents and integrations read and change Amazon data through DataDoe. This page lists 326 Action types by group, with their limits, results, and group guides.

- How to enable and run Actions: https://www.datadoe.com/hub/docs/datadoe-actions/introduction.md
- Full JSON, including the JSON Schema of each Action's `details` (`detailsJsonSchema`): https://api.datadoe.com/api/v1/spec/action-scheme
- Have a DataDoe account? Use the MCP tool `actions_details_schema_get` for the schema, then `actions_start`, or `POST /api/v1/actions`.
- Interactive explorer: https://www.datadoe.com/hub/actions

## Test before you run

- Every Action type supports a dry run. Send the start request with `"dryRun": true`. DataDoe checks the `details` schema, item limit, permissions, Seller or Vendor, and PII access. A dry run does not submit the Action to Amazon, create an Action, or spend AI Tokens, and it works while the Action type is disabled. A Create listing dry run that rejects existing SKUs also looks those SKUs up and does not submit a feed.
- `dryRun` is optional and defaults to `false`, so existing integrations keep working. Run a dry run before every live write.
- Listing, A+ Content, and Multi-Channel Fulfillment changes also have preview Actions that Amazon validates without applying the change: the `AMAZON_LISTINGS_*_VERIFY` Actions (Amazon `VALIDATION_PREVIEW`), `AMAZON_APLUS_CONTENT_VALIDATE`, `AMAZON_MCF_ORDERS_PREVIEW`, and `AMAZON_MCF_DELIVERY_OFFERS_PREVIEW`.
- Add an optional `idempotencyKey` to a live Action. Sending the same request again with the same key returns the original Action instead of running or charging again. A different request with the same key returns HTTP 409.
- Every Action type is disabled until the Organization enables it. Write Actions also need Read and write access for the Seller or Vendor.

## Seller Central & Vendor Central

### Listings

#### `AMAZON_LISTINGS_CREATE`: Create listing

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5000 (API) / 20 (MCP)
- Description: Create Amazon listings or offers on existing ASINs, including [images](https://www.datadoe.com/hub/docs/datadoe-actions/listing-images). On Seller Central, an Organization can reject SKUs Amazon already has before submission. Turning that option on does not turn Create listing on. Amazon processes the feed later, so this cannot promise that an existing listing or a live price will never change.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_LISTINGS_DELETE`: Delete listing

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Delete Amazon listings by SKU, including a parent SKU.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_SHOP_DIRECT_LISTINGS_UPSERT`: Publish Shop Direct listings

- Access: Write
- Accounts: Sellers only
- Marketplaces: US Shop Direct accounts only. A Seller Central or Vendor Central connection is not enough.
- Requires PII access: no
- Max items: 5000 (API) / 20 (MCP)
- Description: Publish Shop Direct listings for a US Shop Direct account. Each change is a complete product or variant. Amazon creates that SKU or replaces it. SKUs you leave out stay as they are. A dry run checks the request and does not call Amazon.
- Result: The Amazon feed id, feed status, result counts, and issues for the submitted SKUs.

#### `AMAZON_LISTINGS_UPDATE`: Update listing

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Easy way to update basic Amazon listing parameters, like name, bullet points, keywords, and [images](https://www.datadoe.com/hub/docs/datadoe-actions/listing-images).
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_LISTINGS_PRICING_UPDATE`: Update listing price

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Set the single-unit price for one audience. Audience defaults to ALL. You can set or remove a sale price, and set quantity-discount tiers when the product type allows that plan. A merge update changes only the fields you send for that audience. An omitted sale price stays in place and can be the price buyers pay.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_LISTINGS_DETAILS_UPDATE`: Update listing details

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Advanced way to update arbitrary Amazon listing attributes.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_LISTINGS_CREATE_VERIFY`: Preview listing create

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5 (API) / 5 (MCP)
- Description: Preview `AMAZON_LISTINGS_CREATE` with Amazon `VALIDATION_PREVIEW`. Does not create the listing. When Create listing rejects existing SKUs, this preview looks up those SKUs first and does not call Amazon validation preview if one already exists or the lookup cannot be confirmed. Returns Amazon status, submission ID, and issues when the preview runs. A successful preview does not replace the check on the later Create listing.
- Result: Amazon status, submission ID, and issues.

#### `AMAZON_LISTINGS_UPDATE_VERIFY`: Preview listing update

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5 (API) / 5 (MCP)
- Description: Preview `AMAZON_LISTINGS_UPDATE` with Amazon `VALIDATION_PREVIEW`. Does not change the listing. Returns Amazon status, submission ID, and issues.
- Result: Amazon status, submission ID, and issues.

#### `AMAZON_LISTINGS_PRICING_UPDATE_VERIFY`: Preview listing price update

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 5 (API) / 5 (MCP)
- Description: Preview `AMAZON_LISTINGS_PRICING_UPDATE` with Amazon `VALIDATION_PREVIEW`. Does not change the price. Returns Amazon status, submission ID, and issues.
- Result: Amazon status, submission ID, and issues.

#### `AMAZON_LISTINGS_DETAILS_UPDATE_VERIFY`: Preview listing details update

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5 (API) / 5 (MCP)
- Description: Preview `AMAZON_LISTINGS_DETAILS_UPDATE` with Amazon `VALIDATION_PREVIEW`. Does not change the listing. Returns Amazon status, submission ID, and issues.
- Result: Amazon status, submission ID, and issues.

#### `AMAZON_LISTINGS_FIND`: Find listings

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5000 (API) / 300 (MCP)
- Description: Find Amazon listings by given identifier (like SKU, ASIN, or UPC).
- Result: Full models of found listings. Each item includes `content` with the title, description, keywords, highlight and up to five bullets. Consumer offers can include `offers[].replenishmentDiscount.discountPercentage`, the seller-funded Subscribe & Save discount in percentage points. Zero means the seller funds no discount. Amazon can omit the object.

#### `AMAZON_LISTINGS_FEES_ESTIMATE`: Estimate listing fees

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 2500 (API) / 300 (MCP)
- Description: Estimate Amazon listing fees for ASINs or SKUs at a given listing and shipping price.
- Result: Estimated fee breakdown per item.

#### `AMAZON_LISTINGS_FEATURED_PRICE_ESTIMATE`: Estimate featured price

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 120 (API) / 40 (MCP)
- Description: Estimate the featured offer expected price (FOEP) for seller SKUs. Supports an optional location segment (`countryCode` + `postalCode`). Does not guarantee Featured Offer placement.
- Result: Full Amazon FOEP response body per SKU.

#### `AMAZON_LISTINGS_COMPETITIVE_SUMMARY_FIND`: Find competitive summary

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 60 (API) / 20 (MCP)
- Description: Find the current competitive summary for ASINs, including featured buying options, reference prices, lowest-priced offers, and similar items. Promotions are inside the offer arrays. Supports optional per-ASIN lowest-priced-offer filters. Amazon does not currently support featured buying options in Saudi Arabia or the United Arab Emirates, so `featuredBuyingOptions` is empty there, even when an ASIN has a Featured Offer. For Buy Box data in those marketplaces, use the `amazon_item_offers` table.
- Result: Full Amazon competitive summary body per ASIN, including nested promotions.

#### `AMAZON_LISTINGS_PRICING_FIND`: Find SKU prices

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 20 (MCP)
- Description: Find the current price of the seller's own offer for up to 20 SKUs. The buying price includes active promotions. The regular price does not. Each offer includes the fulfillment channel and item condition.
- Result: Buying price, regular price, fulfillment channel, and item condition for each SKU.

#### `AMAZON_LISTINGS_PRODUCT_TYPES_FIND`: Find product types

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: List available Amazon product types for the Seller or Vendor.
- Result: Available product types.

#### `AMAZON_LISTINGS_PRODUCT_TYPE_SUGGEST`: Suggest product type

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1000 (API) / 100 (MCP)
- Description: Suggest Amazon product types for given product names.
- Result: Suggested product types per name.

#### `AMAZON_LISTINGS_PRODUCT_TYPE_DEFINITION_FIND`: Find product type definition

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5 (API) / 1 (MCP)
- Description: Retrieve Amazon product type definition schemas for SKUs or product types. Required to use `AMAZON_LISTINGS_DETAILS_UPDATE` and `AMAZON_LISTINGS_CREATE`.
- Result: Product type definition and JSON schema.

#### `AMAZON_LISTINGS_RESTRICTIONS_FIND`: Check listing restrictions

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 100 (API) / 20 (MCP)
- Description: Check listing restrictions for one ASIN per query. Omit the condition to ask Amazon about every applicable condition. Call this before a listing change. An empty result means Amazon returned no restrictions for that query. It does not mean the listing would be accepted or that the ASIN is eligible for FBA. A failed check has no restriction flag.
- Result: Restrictions Amazon returned for that query, including reason messages and approval links. The links are data. DataDoe does not open them.

#### Guide: Publish Shop Direct listings

`AMAZON_SHOP_DIRECT_LISTINGS_UPSERT` publishes Shop Direct listings for a US Shop Direct account. Send one complete product or variant in each `details.changes` entry. Amazon creates that SKU or replaces it. SKUs you leave out stay unchanged. A price change still needs the full record.

The account must be bound to a Shop Direct merchant. A Seller Central or Vendor Central connection is not enough. The marketplace is the US store.

`dryRun` checks the request and the Shop Direct account. It does not call Amazon, create an Action, or charge AI Tokens.

One Action sends one feed. The API accepts 5,000 changes. MCP accepts 20. Amazon accepts 25,000 records in one feed. Split a larger catalog into more than one Action.

#### Guide: Listing validation preview

`AMAZON_LISTINGS_CREATE_VERIFY`, `AMAZON_LISTINGS_UPDATE_VERIFY`, `AMAZON_LISTINGS_DETAILS_UPDATE_VERIFY`, and `AMAZON_LISTINGS_PRICING_UPDATE_VERIFY` call Amazon Listings Items with `mode=VALIDATION_PREVIEW`. Each call checks one SKU and returns Amazon status, submission ID, and issues. The preview does not create or change the listing. Amazon validation preview does not accept a merge. DataDoe previews a merge with replace and the same values. The write still sends merge.

On Vendor Central, `AMAZON_LISTINGS_UPDATE_VERIFY` looks up each SKU and uses that listing product type. If DataDoe cannot read the product type, the preview records an error for the SKU and does not call Amazon validation preview. Seller Central listing update previews keep product type `PRODUCT`.

VERIFY Actions accept up to five distinct SKUs through the API or MCP. All changes for each SKU are sent together in one Amazon request. Update previews also keep the matching write Action’s total change limit: 5,000 through the API or 50 through MCP. When Create listing rejects existing SKUs, `AMAZON_LISTINGS_CREATE_VERIFY` looks up those SKUs first. If Amazon already has a SKU, or DataDoe cannot confirm a SKU, the preview stops and does not call Amazon validation preview.

`dryRun` is a different check. It validates the DataDoe request and does not submit the change. For create and details updates, `dryRun` also checks the product-type schema. A pricing dry run checks that schema when the change includes `productType`. A basic listing update dry run does not fetch it. A delete dry run checks the SKU list and does not call Amazon. A Create listing dry run that rejects existing SKUs also looks up those SKUs. It still does not submit a feed.

To check a listing before a write, run `dryRun`, then the matching VERIFY Action, then the write Action. Pricing preview is Seller Central only, matching `AMAZON_LISTINGS_PRICING_UPDATE`.

#### Guide: Delete a listing

`AMAZON_LISTINGS_DELETE` deletes listings by SKU for Seller Central and Vendor Central. Send `skus`. DataDoe submits a JSON listings feed. Each message uses `operationType` DELETE and does not include a product type or attributes.

`dryRun` checks the SKU list and does not call Amazon. Amazon's delete operation has no validation preview, so there is no verify Action.

Deleting a parent SKU removes that parent listing and its relationships to child listings. The child listings remain. Amazon does not change whether buyers can purchase them.

Vendor Central requests require `vendorCode`. Seller Central requests must not include `vendorCode`. DataDoe rejects duplicate SKUs in one request.

#### Guide: Listing requirements

Each change in `AMAZON_LISTINGS_CREATE` can include `requirements`. When you omit it, DataDoe uses `LISTING`.

Choose one value:

- `LISTING` creates a full listing, with product data and your offer
- `LISTING_OFFER_ONLY` adds your offer on an ASIN that already exists in the Amazon catalog
- `LISTING_PRODUCT_ONLY` sends product data without an offer

A dry run checks attributes against the product type schema for that value. Load the same value with `AMAZON_LISTINGS_PRODUCT_TYPE_DEFINITION_FIND` and `productTypeRequirementsSet`.

For `LISTING_OFFER_ONLY`, send the SKU, condition, price, and fulfillment attributes required by that schema.

#### Guide: Reject existing SKUs

`rejectExistingSkus` on `AMAZON_LISTINGS_CREATE` and `AMAZON_LISTINGS_CREATE_VERIFY` rejects SKUs Amazon finds before submission. The check is Seller Central only. Vendor Central rejects an explicit true value. Omit the field, or send false, to keep the current Vendor Central flow.

The check runs when the request sets `rejectExistingSkus` to true or the Organization setting is on. Under Settings, Actions, Create listing, that setting is stored separately from the Action on or off switch. Turning the option on does not turn Create listing on. A request cannot turn the Organization setting off by omitting the field or sending false.

DataDoe stores whether the check was required when it accepts the Action. At execution, the check runs when that saved requirement is on or the Organization setting is on now. A queued Action cannot skip a check that was required when it was accepted.

The check calls getListingsItem for each distinct SKU, using the seller id and the marketplace of the feed. A listing for the same ASIN under a different SKU is allowed. A SKU Amazon returns is a conflict, including an inactive listing, a suppressed listing, or a listing with no offer. The same rule applies to `LISTING`, `LISTING_PRODUCT_ONLY`, and `LISTING_OFFER_ONLY`. Only an HTTP 404 whose JSON body lists `NOT_FOUND` for that SKU lets it proceed. A bodyless 404, an HTML 404, an empty response, or a response for a different SKU fails the check. An authorization error, an ambiguous response, a timeout, or retries that run out fail the check. DataDoe reserves one getListingsItem call for that seller and region immediately before each request to Amazon, including a retry. Reservations are one every 200 milliseconds and are shared by every runtime. Amazon's published default for getListingsItem is 5 requests per second and a burst of 10.

If any SKU exists, DataDoe rejects the whole Action and names those SKUs. The result code is `LISTINGS_CREATE_EXISTING_SKU`. If a lookup fails, the result code is `LISTINGS_CREATE_SKU_LOOKUP_FAILED`. A batch that both finds a SKU and fails another lookup stays blocked, returns the lookup failure, and still lists the SKUs Amazon already has in `existingSkus`. Neither result submits a feed.

The feed worker waits for the previous createFeed, then reads the Organization setting once for that attempt. That read sets the limit of 1,000 changes and whether DataDoe looks up the SKUs. A Seller Central Create listing createFeed does not retry inside the request. A throttle returns to the worker, which reads the setting again before the next attempt, even when the previous attempt was not guarded. The next attempt looks the SKUs up only when that read requires the check. Other feed types keep retries inside the request. The wait until the next feed starts when createFeed finishes, so a long lookup does not let the next feed submit early. Polling after a feed id is stored does not repeat the lookup. A dry run and Preview listing create run the same lookup when the safeguard is on. They do not submit a feed. A guarded preview looks up each SKU first. If Amazon already has a SKU, or DataDoe cannot confirm a SKU, the preview stops and does not call Amazon validation preview. A successful dry run or preview does not replace the worker check. Demo mode does not call Amazon.

Create listing allows 1,000 guarded changes, 5,000 unguarded API changes, and 20 changes on MCP. A guarded API dry run can check 97 distinct SKUs when enough time remains for each shared reservation, the shared-table read after each later slot, and each Amazon response. It keeps time to return the failure. When less time remains, it returns `LISTINGS_CREATE_SKU_LOOKUP_FAILED` and does not look the SKUs up. Preview listing create allows 5 distinct SKUs and does not use the Create listing limits. Only an Organization admin can change the setting. Amazon processes the feed asynchronously. Someone else can create a SKU after the lookup and before Amazon applies the update. This cannot promise that an existing listing or a live price will never change.

#### Guide: FBA eligibility and listing restrictions

Call `AMAZON_FBA_ELIGIBILITY_FIND` and `AMAZON_LISTINGS_RESTRICTIONS_FIND` yourself before you plan an inbound shipment or a listing change. A listing write does not run them. These checks read Seller Central at that moment. They do not enroll products, create offers, approve products, or create shipments. Listing VERIFY Actions check a proposed listing separately.

See [FBA eligibility and listing restrictions](https://www.datadoe.com/hub/docs/datadoe-actions/fba-eligibility).

#### Guide: Listing images

To set listing images on create or update, upload files to the `LISTING_IMAGES` group first, then reference file UUIDs in `AMAZON_LISTINGS_CREATE` or `AMAZON_LISTINGS_UPDATE`. See [Files](https://www.datadoe.com/hub/docs/datadoe-features/files) for upload details and [Actions: Listing images](https://www.datadoe.com/hub/docs/datadoe-actions/listing-images) for the full workflow, slot mapping, and MCP and API examples.

### A+ Content

#### `AMAZON_APLUS_CONTENT_ADD`: Add A+ content

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Create Amazon A+ Content documents (Standard, Premium, or Brand Story) and optionally associate ASINs.
- Result: Created content document reference keys.

#### `AMAZON_APLUS_CONTENT_UPDATE`: Update A+ content

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Update an existing Amazon A+ Content document.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_APLUS_CONTENT_FIND`: Find A+ content

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 20 (MCP)
- Description: Search or retrieve Amazon A+ Content documents by content reference key.
- Result: Content documents and metadata.

#### `AMAZON_APLUS_CONTENT_ASINS_UPDATE`: Update A+ content ASINs

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Replaces every ASIN linked to an A+ Content document with the list in the request. Include every ASIN that should keep this content. An ASIN left out of the list loses the content. Read the current list with Find A+ content ASINs. Stop if that result is incomplete or includes nextPageToken. Send one complete list for each document. If the final list has more than 100 ASINs, stop. Never split one document list across items or requests. If Amazon has already approved the document, Amazon sets it back to draft. Submit the document again with Publish A+ content before the content shows on the new ASINs.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_APLUS_CONTENT_ASINS_FIND`: Find A+ content ASINs

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 25 (MCP)
- Description: List ASIN relations for A+ Content documents.
- Result: ASIN relations per document.

#### `AMAZON_APLUS_CONTENT_VALIDATE`: Validate A+ content

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Validate A+ Content documents and ASIN relations before publishing.
- Result: Validation results per document.

#### `AMAZON_APLUS_CONTENT_PUBLISH`: Publish A+ content

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 25 (MCP)
- Description: Submit an A+ Content document for Amazon approval.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_APLUS_CONTENT_SUSPEND`: Suspend A+ content

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 25 (MCP)
- Description: Suspend a published A+ Content document.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_APLUS_CONTENT_PUBLISH_RECORDS_FIND`: Find A+ publish records

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 100 (API) / 50 (MCP)
- Description: Search A+ Content publish records by ASIN.
- Result: Publish records per ASIN.

#### `AMAZON_APLUS_MEDIA_ADD`: Add A+ media

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Register A+ media assets: images, videos from APLUS_VIDEOS files, and video thumbnail pairings for Premium video modules.
- Result: Media IDs, status, and related media per asset.

#### `AMAZON_APLUS_MEDIA_FIND`: Find A+ media

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 25 (MCP)
- Description: Retrieve A+ media assets by media ID, including processing status and video pairings.
- Result: Media metadata, status, and issues per asset.

#### `AMAZON_APLUS_MEDIA_UPDATE`: Update A+ media

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Update the title or the accessibility descriptions of A+ media assets.
- Result: Updated media metadata per asset.

#### Guide: Replace A+ Content ASINs

`AMAZON_APLUS_CONTENT_ASINS_UPDATE` replaces the full ASIN list on a document. Read the current list with `AMAZON_APLUS_CONTENT_ASINS_FIND`. Stop if that result is incomplete or includes `nextPageToken`. Send one complete list for each document, including every ASIN that should stay linked. An ASIN left out of the request loses this content. If the final list has more than 100 ASINs, stop and explain the limit. Never split one document's list across items or requests.

If the document is approved, Amazon sets it back to draft when the ASIN list changes. Submit it again with `AMAZON_APLUS_CONTENT_PUBLISH` before the content shows on the new ASINs. An ASIN can be on a document list without that document being published on the product page. Check `AMAZON_APLUS_CONTENT_PUBLISH_RECORDS_FIND` for the ASIN.

#### Guide: A+ Content images and videos

To include images in A+ Content documents, upload files to the `APLUS_IMAGES` group first, then reference file UUIDs in image components inside `AMAZON_APLUS_CONTENT_ADD`, `AMAZON_APLUS_CONTENT_UPDATE`, or `AMAZON_APLUS_CONTENT_VALIDATE`.

To add a Premium A+ video, upload an MP4 file of up to 200 MB to the `APLUS_VIDEOS` group and register it with `AMAZON_APLUS_MEDIA_ADD`. One Action uploads up to 3 videos. Use `uploadMode: UPLOAD_URL` in MCP `files_create` for videos.

#### Guide: Premium A+ and Brand Story

A+ Content Actions accept Standard (`STANDARD_*`), Premium (`PREMIUM_*`), and Brand Story (`BRAND_STORY_*`) modules. Keep one module family per document:

- Standard and Premium documents use `contentType` `EBC` (sellers) or `EMC` (vendors) and take up to seven modules. Standard documents of vendors take up to five.
- Brand Story documents use `contentType` `BrandStory`: exactly one `BRAND_STORY_IMAGE_WITH_LOGO` background module plus up to 19 cards, for sellers and vendors.

Premium video modules (`PREMIUM_VIDEO_TEXT`, `PREMIUM_HERO_VIDEO`, `PREMIUM_VIDEO_IMAGE_CAROUSEL`) reference a video and its thumbnail by `videoMediaId` and `imageMediaId`. Register a video with `AMAZON_APLUS_MEDIA_ADD`: pass an `APLUS_VIDEOS` file as `fileId` to upload a new video, or the `mediaId` of an existing one, plus `descriptions` (one per locale) and a thumbnail. The thumbnail can be an `APLUS_IMAGES` file, an existing media library path, or a `mediaId`. Amazon can take up to 48 hours to process a video; check its status with `AMAZON_APLUS_MEDIA_FIND`.

You can send `AMAZON_APLUS_CONTENT_FIND` output back to `AMAZON_APLUS_CONTENT_UPDATE` after your changes. Include `imageCropSpecification` on every image. FIND can omit it on catalog images (`/images/I/…`) for some ASIN cards. `PREMIUM_COMPARISON_SCROLLER` product images still need a crop, including catalog images. Amazon rejects the document when that crop is missing.

Each `AMAZON_APLUS_CONTENT_FIND` result also has `publicImageUrls`, next to `data`. It maps each A+ media library image path, such as `aplus-media-library-service-media/…`, to a public image URL that you can open in a browser. It leaves out Brand Story and catalog image paths. Leave out `publicImageUrls` when you send the output to `AMAZON_APLUS_CONTENT_UPDATE`.

`AMAZON_APLUS_CONTENT_FIND` skips documents with premium modules that Amazon SP-API does not expose. Those documents are listed under `skipped` and do not fail the Action.

### Orders

`AMAZON_ORDERS_FIND`, `AMAZON_ORDERS_GET`, and `AMAZON_ORDERS_GET_METRICS` are a live preview of current Amazon data. For large volumes and long-term analysis, use an Export or a BigQuery query. Those also refresh during the day. Repeated FIND Actions cost more than one Export or one query.

#### `AMAZON_ORDERS_CANCEL`: Cancel order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Cancel an Amazon order item with a given cancellation reason.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_ORDERS_REFUND`: Refund order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 200 (API) / 50 (MCP)
- Description: Refund a seller-fulfilled Amazon order item in any marketplace. Use the currency of the marketplace. Amounts are totals for the refunded quantity, not unit prices. When Amazon lists VAT or sales tax separately for the order, send it in the tax fields. DataDoe subtracts a restocking fee from the item price. The REST API accepts up to 200 refund lines. MCP accepts up to 50 refund lines. A dry run returns the amounts DataDoe will send to Amazon. Amazon has no preview for this feed, so a dry run does not confirm that Amazon will accept the refund. An accepted line means Amazon accepted the adjustment. It does not confirm that the buyer has been paid.
- Result: The result includes the feed ID, feed status, and one result per line. Each line is accepted, rejected, or unknown, with the Amazon code and message when Amazon returns them.

#### `AMAZON_ORDERS_CONFIRM_SHIPMENT`: Confirm shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Confirm shipment for an Amazon order item and upload tracking information. Optional Transparency codes and a package reference confirm a package through Amazon shipment confirmation. Lines without codes and without a package reference stay on the fulfillment feed, where Amazon may reject a line that needs codes.
- Result: Each Transparency package is accepted, rejected, or unknown. Retry an unknown package with the same package reference. An ordinary shipment confirms that Amazon accepted the feed.

#### `AMAZON_ORDERS_FIND`: Find orders

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Live preview of current orders through Amazon `searchOrders`. One search per Action. Pass `paginationToken` to read the next page. Amazon allows about one search every 3 minutes. `marketplaceIds` can include only marketplaces connected as Sellers in this Organization for the same selling partner. Omit `marketplaceIds` to use the connected marketplace. `BUYER`, `RECIPIENT`, and `TAX` require Organization PII access.
- Result: The Amazon `searchOrders` payload, including `nextToken` when another page exists.

#### `AMAZON_ORDERS_GET`: Get order

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Live preview of one current order through Amazon `getOrder` version 2026-01-01. One order per Action. Amazon allows about one request every 2 seconds. The order must belong to the marketplace of the selected Seller Central account. DataDoe uses the Seller Central connection to choose the Amazon region. `BUYER`, `RECIPIENT`, and `TAX` require Organization PII access. Gift messages, buyer customization files, vehicle identifiers, trade-ins, and payment applicants are returned only when `includedData` has one of those sets.
- Result: The Amazon `getOrder` payload for that order, including its items. Optional sections appear only when Amazon returns them.

#### `AMAZON_ORDERS_CANCEL_FULL`: Cancel whole order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Cancels one whole unshipped seller-fulfilled order through Amazon `cancelOrder` version 2026-01-01. Send `orderId` and `cancelReasonCode` only. `dryRun` reads the order and does not cancel it. The Action stays pending until Amazon shows the order as cancelled. Amazon-fulfilled and shipped orders are rejected. If DataDoe cannot find out whether Amazon received the cancellation, the Action ends with `CANCELLATION_UNCONFIRMED`. Check that order in Seller Central before starting another cancellation. This Action does not require PII access.
- Result: Pending until Amazon shows the order as cancelled. The result records the fulfillment status and whether a cancellation was sent. It does not include the order.

#### `AMAZON_ORDERS_GET_METRICS`: Get order metrics

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 200 (API) / 100 (MCP)
- Description: Live preview of aggregated order metrics. DataDoe fills `marketplaceIds` from the Seller Central connection. Use `from` (inclusive) and `to` (exclusive). Amazon allows about one request every 2 seconds. The API limit fits one 15-minute Action run at that pace.
- Result: Aggregated metrics for the connection marketplace.

### Buyer messaging

Order messages send one message about one order. Messaging automations are separate. They list, read, create, and update automatic replies to buyer questions.

A seller can have up to 10 automations, including deactivated ones. Creating one turns it on immediately. An update replaces the whole configuration, and any store you leave out is removed. When the Action runs, DataDoe does not send the update unless you can use this Action on every store the automation already covers. Include a store only when it is connected as a Seller for this selling partner in the Organization and your access allows this Action on that account. DataDoe waits one second between items in one Action. A dry run checks the request and does not call Amazon. Do not retry a create or update that may have succeeded.

Each list query returns one page. Pass `paginationToken` with the same other fields to read the next page. The next page token is `pagination.nextToken`. Set `includeMarketplaceAutomations` to true to include each store reply and trigger conditions.

#### `AMAZON_ORDERS_SOLICITATION_FEEDBACK_SEND`: Send review solicitation

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 300 (API) / 300 (MCP)
- Description: Send a product review and seller feedback solicitation for an Amazon order.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_ORDERS_MESSAGING_ACTIONS_FIND`: Find order message actions

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 60 (API) / 20 (MCP)
- Description: List Amazon Messaging actions available for an order, including the schema Amazon returns for each action. Review solicitations stay on `AMAZON_ORDERS_SOLICITATION_FEEDBACK_SEND`.
- Result: Available action names and schemas.

#### `AMAZON_ORDERS_MESSAGING_ATTRIBUTES_GET`: Get order message attributes

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 60 (API) / 20 (MCP)
- Description: Read the buyer locale to use for outbound message text.
- Result: Buyer locale.

#### `AMAZON_ORDERS_MESSAGES_CUSTOMIZATION_DETAILS_SEND`: Send customization details message

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Ask the buyer to provide or verify customization details. Text is optional when at least one `ORDER_MESSAGE_FILES` attachment is included.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_DELIVERY_DETAILS_SEND`: Send delivery details message

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 30 (API) / 10 (MCP)
- Description: Ask the buyer to arrange delivery or confirm delivery contact information.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_ORDER_DETAILS_SEND`: Send order details message

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 30 (API) / 10 (MCP)
- Description: Ask an order-related question before shipment.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_SERVICE_DETAILS_SEND`: Send service details message

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 30 (API) / 10 (MCP)
- Description: Arrange a Home Service call or gather information before it.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_LEGAL_DISCLOSURE_SEND`: Send legal disclosure

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Deliver documents a seller is legally required to provide. Attach `ORDER_MESSAGE_FILES` (PDF, PNG, or JPG).
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_WARRANTY_SEND`: Send warranty

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Send warranty documents. Optional coverage dates must be ISO-8601, and the end date must be on or after the start date.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_DIGITAL_ACCESS_KEY_SEND`: Send digital access key

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Send an access key required for purchased digital content. Provide text, an `ORDER_MESSAGE_FILES` attachment, or both.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_UNEXPECTED_PROBLEM_SEND`: Send unexpected problem message

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 30 (API) / 10 (MCP)
- Description: Send a critical notice about a problem affecting order completion.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_ORDERS_MESSAGES_INVOICE_SEND`: Send invoice

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Send the buyer an invoice. Each file must be a PDF in `ORDER_MESSAGE_FILES`.
- Result: Confirmation that Amazon accepted the message.

#### `AMAZON_MESSAGING_AUTOMATIONS_FIND`: Find messaging automations

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: List messaging automations that include this store. A configuration can also apply to other stores. Filter by automation type or sub-type. Set `includeMarketplaceAutomations` to true to include each store reply and trigger conditions. Each query returns one page of up to 50 configurations. Pass `paginationToken` with the same other fields to read the next page.
- Result: Configurations in `automationConfigurations`, with `pagination.nextToken` when another page is available.

#### `AMAZON_MESSAGING_AUTOMATIONS_GET`: Get messaging automation

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Read one messaging automation by its id. The response includes each store reply text and trigger conditions.
- Result: The automation configuration.

#### `AMAZON_MESSAGING_AUTOMATIONS_ADD`: Create messaging automation

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Create a messaging automation. Amazon turns it on immediately and can send replies to buyers. A seller can have up to 10 automations, including deactivated ones. The display name must be unique for this seller, ignoring letter case. Trigger conditions cannot overlap another active automation in the same store. Include a store only when it is connected as a Seller for this selling partner in the Organization and your access allows this Action on that account. A dry run checks the request and does not call Amazon. Do not retry a create that may have succeeded.
- Result: The created automation configuration.

#### `AMAZON_MESSAGING_AUTOMATIONS_UPDATE`: Update messaging automation

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Replace a messaging automation. Send the complete name, status, and store entries. Any store you leave out is removed. When the Action runs, DataDoe does not send the update unless you can use this Action on every store the automation already covers. Set status to `DEACTIVATED` to stop replies without deleting it, or `ACTIVE` to turn it back on. Include a store only when it is connected as a Seller for this selling partner in the Organization and your access allows this Action on that account. A dry run checks the request and does not call Amazon. Do not retry an update that may have succeeded.
- Result: The updated automation configuration.

### FBM shipping and tracking

#### `AMAZON_ORDERS_GET_SHIPPING_RATES`: Get FBM shipping rates

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Get Amazon Buy Shipping rates for an FBM order. Optional `shipDate` is an ISO 8601 date-time with `Z` or an offset for the requested pickup; omit it to rate for now. A rate with `requiresAdditionalInputs` true stays in `rates`. Call Get FBM shipping additional inputs with that `requestToken` and `rateId` before you buy it. Copy `format`, `size`, and any `dpi` / `pageLayout` from one print option in `supportedDocumentSpecifications` onto CREATE. Choose `needFileJoining` from its `supportedFileJoiningOptions` and include every mandatory document name from `supportedDocumentDetails` in `requestedDocumentTypes`. `shipFrom.countryCode` is ISO 3166-1 alpha-2 (`GB`, not marketplace `UK`).
- Result: Slim rates, including rates that need additional inputs, ineligible rates, and a requestToken that expires in about 10 minutes.

#### `AMAZON_ORDERS_GET_SHIPPING_ADDITIONAL_INPUTS`: Get FBM shipping additional inputs

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Load the additional-input schema for one quoted rate. Use the `requestToken` and `rateId` from Get FBM shipping rates when `requiresAdditionalInputs` is true. DataDoe calls Amazon getAdditionalInputs with the same shipping business id as the quote. Copy matching values into Create FBM shipment `additionalInputs`. Do not invent identifiers or placeholders. The requestToken expires in about 10 minutes.
- Result: The requestToken, rateId, and the schema Amazon returned. Nothing is bought.

#### `AMAZON_ORDERS_CREATE_SHIPMENT`: Create FBM shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Purchase an Amazon Buy Shipping label for an FBM order. The label uses the pickup time from the quoted rate, including `shipDate` when the quote set one. Pass that rate's `requestToken` and `rateId` before the token expires (~10 minutes). Requires `documentSize` copied from the chosen rate. When the rate has `requiresAdditionalInputs` true, set `requiresAdditionalInputs` true and send `additionalInputs` that match Get FBM shipping additional inputs, including plain text when that schema asks for text. DataDoe checks those values against a fresh Amazon schema and does not buy the label if they are missing or do not match. Omit both fields when the rate does not require additional inputs. `needFileJoining` defaults to `true`; `requestedDocumentTypes` defaults to `["LABEL"]`. Include mandatory `PACKSLIP`, `RECEIPT`, or `CUSTOM_FORM` documents when the chosen print option requires them. A missing `pageLayout` stays omitted; copy it when the rate specifies one. If purchase times out, do not buy again; `GET_SHIPMENT_DOCS` only works with a known `shipmentId`. If additional inputs fail before purchase, the label was not bought.
- Result: Shipment and tracking ids, a signed `labelDownloadUrl` valid until `expiresAt` (~15 min). Reprint via `AMAZON_ORDERS_GET_SHIPMENT_DOCS`. Amazon still has the document after the S3 object is gone (7 days).

#### `AMAZON_ORDERS_GET_SHIPMENT_DOCS`: Get FBM shipment documents

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Re-fetch Amazon Buy Shipping documents when reprinting or when a signed URL expired. Requires a known `shipmentId` and `packageClientReferenceId`.
- Result: Document metadata and a fresh signed `labelDownloadUrl` valid until `expiresAt` (~15 min).

#### `AMAZON_ORDERS_CANCEL_SHIPMENT`: Cancel FBM shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Void a paid Amazon Buy Shipping label before carrier scan.
- Result: `{ shipmentId, canceled: true }`. Requires `confirm: true`.

#### `AMAZON_ORDERS_MFN_GET_SHIPPING_SERVICES`: Get MFN shipping services

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Quote Amazon Merchant Fulfillment services for one package of an FBM order. Merchant Fulfillment labels are Amazon Buy Shipping labels, like the labels from Create FBM shipment. Use these Actions when the order has Transparency items, because Amazon marks the order shipped when you buy the label. `shipFrom` needs `email` and `phone`. Weights use `OUNCE` or `GRAM`. `deliveryExperience` defaults to `DeliveryConfirmationWithoutSignature` and `carrierWillPickUp` to `false`. Do not send Transparency codes here. Amazon does not check them in a quote.
- Result: Each request returns `services` with `shippingServiceId`, `shippingServiceOfferId`, carrier, rate, delivery dates, `availableLabelFormats`, `requiresAdditionalSellerInputs` and `benefits`. `benefits.includedBenefits` lists the Buy Shipping protections Amazon includes with that service, such as `CLAIMS_PROTECTED`. `benefits.excludedBenefits` lists the protections it leaves out, each with Amazon's `reasonCodes`. It also returns `rejectedServices` with a reason code, and the `shipmentRequest` to send unchanged to Create MFN shipment. MCP returns the first 25 rejected services, and `rejectedServicesTotal` gives the full count. When Amazon leaves out `requiresAdditionalSellerInputs`, DataDoe returns `false`.

#### `AMAZON_ORDERS_MFN_GET_ADDITIONAL_INPUTS`: Get MFN shipping additional inputs

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Load the seller inputs Amazon needs for one Merchant Fulfillment service. Call it only when the chosen service has `requiresAdditionalSellerInputs` true. Send the same `orderId` and `shipFrom` as the quote.
- Result: `shipmentLevelFields` and `itemLevelFieldsList` as Amazon returns them. Copy matching values into Create MFN shipment `shipmentLevelSellerInputs` and `items[].sellerInputs`.

#### `AMAZON_ORDERS_MFN_CREATE_SHIPMENT`: Create MFN shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Buy an Amazon Merchant Fulfillment label. Amazon marks the order shipped when the label is bought, so send Transparency codes here, not with Confirm shipment. Send the `shipmentRequest` from Get MFN shipping services unchanged, with the chosen `shippingServiceId` and `shippingServiceOfferId`. `items[].transparencyCodes` is optional. When sent, it needs one distinct code per unit. Pick `labelFormat` from the service `availableLabelFormats`. When the service has `requiresAdditionalSellerInputs` true, set it to true and send the inputs, each with one `valueAs` field that matches its `dataType`. DataDoe checks them against a fresh Amazon schema and does not buy the label if they are missing or do not match. If Amazon says the offer is no longer available, quote again. If Amazon says the items already shipped, a label was already bought. If the purchase times out, do not buy again. If the Action stops during a purchase, DataDoe does not buy that label again. Check the order before you retry it.
- Result: Each purchase returns `shipmentId`, `trackingId`, `status`, carrier, service, rate and a signed `labelDownloadUrl` valid until `expiresAt` (about 5 minutes). Each status or history read returns a new link while DataDoe keeps the label file (7 days). When no label file is available, for example after those 7 days, `labelDownloadUrl` is null. Reprint the label with Get MFN shipment using the `shipmentId`. `labelDownloadMessage` is optional. It is present only when DataDoe could not read the label file or create the link, and it says how to get the label. A failed purchase returns its own message. `transparencyCodeCounts` has one entry for each item you sent codes for. It gives the number of codes you sent (`sent`), the number Amazon returned on the shipment (`returnedByAmazon`) and whether they are the same codes (`matchesSent`). Amazon does not return a status for accepted codes. The counts show what Amazon saved on the shipment, not whether a unit passed a Transparency check. Transparency codes are never returned.

#### `AMAZON_ORDERS_MFN_GET_SHIPMENT`: Get MFN shipment

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Get a Merchant Fulfillment shipment by its `shipmentId` (a UUID). Use it to reprint a label or check a refund. An unknown `shipmentId` returns "shipment not found or not owned by this seller".
- Result: `status` (`Purchased`, `RefundPending`, `RefundRejected` or `RefundApplied`), `trackingId`, service, and a fresh signed `labelDownloadUrl` valid until `expiresAt`. Each status or history read returns a new link while DataDoe keeps the label file (7 days). When no label file is available, `labelDownloadUrl` is null. Run Get MFN shipment again for a new label. `labelDownloadMessage` is optional. It is present only when DataDoe could not read the label file or create the link, and it says how to get the label.

#### `AMAZON_ORDERS_MFN_CANCEL_SHIPMENT`: Cancel MFN shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Void a Merchant Fulfillment label by its `shipmentId`. Requires `confirm: true`. Cancelling asks Amazon for a refund. Amazon can still reject it. Check the final status with Get MFN shipment: `RefundApplied` means Amazon refunded the label, and `RefundRejected` means it did not.
- Result: `shipmentId` and `status`, normally `RefundPending`. `RefundPending` does not mean the label is refunded yet.

#### `AMAZON_SHIPMENT_TRACKING_SUBSCRIBE`: Subscribe shipment tracking

- Access: Write
- Accounts: Sellers and Vendors
- Marketplaces: US marketplace only.
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Subscribe to shipment milestone notifications for one tracking identifier, such as a carrier tracking number or a freight PRO number.
- Result: Subscription details for each tracking identifier.

#### `AMAZON_SHIPMENT_TRACKING_GET`: Get shipment tracking

- Access: Read
- Accounts: Sellers only
- Marketplaces: US marketplace only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read Amazon tracking detail for one identifier, such as a PRO number or a carrier tracking number with an optional carrier code. This does not create a subscription.
- Result: Amazon tracking detail in response.trackingDetail.

#### Guide: Buy Shipping labels

From 1 November 2026, a business-to-consumer item shipped from outside the European Union into the European Union needs product identifiers. The United Kingdom counts as outside the European Union. A shipment that starts and ends inside the European Union does not use this step.

Amazon adds the ASIN. You supply a manufacturer part number or a model number for each item. If the item has neither, use its barcode. Add an EAN, GTIN, UPC, ISBN, or ISSN when you have one. Do not invent identifiers or placeholders. Amazon does not fill these values from the listing, and it does not check their format. The fields you send are the ones in the schema for that rate.

1. Call `AMAZON_ORDERS_GET_SHIPPING_RATES`. A rate with `requiresAdditionalInputs` true stays in `rates`.
2. Call `AMAZON_ORDERS_GET_SHIPPING_ADDITIONAL_INPUTS` with that rate's `requestToken` and `rateId`. The result is the schema Amazon returned. The token expires in about 10 minutes.
3. Call `AMAZON_ORDERS_CREATE_SHIPMENT`. Set `requiresAdditionalInputs` to true and send `additionalInputs` in the form the schema describes, including plain text when the schema asks for text. DataDoe checks the values against a fresh schema and does not buy the label if they are missing or do not match.
4. Omit both fields when the rate does not require additional inputs.

If the schema check fails, the label was not bought. Correct the values, or request rates again. Do not buy the same label again after a purchase timeout. A timeout can mean Amazon already bought the label. An expired token or a mismatched rate fails before purchase.

#### Guide: Merchant Fulfillment labels with Transparency codes

Amazon marks an order shipped when you buy its label. Use the Merchant Fulfillment Actions when a package has Transparency items, so the codes go with the purchase. Confirm shipment comes too late for these orders.

1. Call `AMAZON_ORDERS_MFN_GET_SHIPPING_SERVICES`. `shipFrom` needs `email` and `phone`. Do not send codes here.
2. If the chosen service has `requiresAdditionalSellerInputs` true, call `AMAZON_ORDERS_MFN_GET_ADDITIONAL_INPUTS`.
3. Call `AMAZON_ORDERS_MFN_CREATE_SHIPMENT` with the returned `shipmentRequest` unchanged, the chosen `shippingServiceId` and `shippingServiceOfferId`, and one distinct code per unit in `items[].transparencyCodes`.
4. Reprint the label with `AMAZON_ORDERS_MFN_GET_SHIPMENT`, or void it with `AMAZON_ORDERS_MFN_CANCEL_SHIPMENT`.

If Amazon says the offer is no longer available, quote again. Do not buy the same label again after a purchase timeout. Voiding a label asks Amazon for a refund. Check `AMAZON_ORDERS_MFN_GET_SHIPMENT` until the status is `RefundApplied` or `RefundRejected`.

### FBA and MCF

MCF order lifecycle uses Fulfillment Outbound **v2026-07-04**. Return actions use **v2020-07-01** because Amazon has not ported returns to v2026.

#### `AMAZON_FBA_ELIGIBILITY_FIND`: Check FBA eligibility

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 100 (API) / 20 (MCP)
- Description: Check one ASIN and one program, `INBOUND` or `COMMINGLING`, per query. Call this before you plan an inbound shipment. `INBOUND` uses the connected marketplace. `COMMINGLING` does not send a marketplace. The check does not enroll the product or create a shipment. A failed check has no eligibility value.
- Result: Whether the ASIN is eligible for that program, and any ineligibility reason codes Amazon returned.

#### `AMAZON_FBA_REMOVAL_ORDERS_ADD`: Add FBA removal order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 5000 (API) / 50 (MCP)
- Description: Create an FBA removal order to return, dispose of, or liquidate inventory held in an Amazon fulfillment center.
- Result: Confirmation that Amazon accepted the Action.

#### `AMAZON_MCF_ORDERS_ADD`: Add MCF order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Create an MCF order so Amazon can pick, pack, and ship FBA inventory to a non-Amazon customer.
- Result: Confirmation that Amazon accepted the order.

#### `AMAZON_MCF_ORDERS_UPDATE`: Update MCF order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Hold or ship an existing MCF order.
- Result: Confirmation that Amazon accepted the update.

#### `AMAZON_MCF_ORDERS_FIND`: Find MCF orders

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 100 (API) / 25 (MCP)
- Description: Operational lookup of recent MCF orders. **Not for analytics** — warehouse reporting stays in data tables / BigQuery (same rule as listings find). Returns one page per call and does not auto-paginate.
- Result: MCF order list or a single order.

#### `AMAZON_MCF_ORDERS_CANCEL`: Cancel MCF order

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 50 (API) / 20 (MCP)
- Description: Cancel an MCF order.
- Result: Confirmation that Amazon accepted the cancellation.

#### `AMAZON_MCF_ORDERS_PREVIEW`: Preview MCF order

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Draft a full MCF order preview (`getOrderPreview`) including line items and destination.
- Result: Amazon order preview, including estimated fees.

#### `AMAZON_MCF_DELIVERY_OFFERS_PREVIEW`: Preview MCF delivery offers

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Retrieve MCF delivery offers (`getOffers`) for one or more SKUs. Origin is taken from the connection marketplace.
- Result: Amazon delivery offers.

#### `AMAZON_MCF_RETURNS_REASON_CODES_FIND`: Find MCF return reason codes

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Look up MCF return reason codes via Fulfillment Outbound **v2020-07-01** (`listReturnReasonCodes`). Marketplace comes from the connection.
- Result: Return reason codes per SKU.

#### `AMAZON_MCF_RETURNS_ADD`: Add MCF return

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Create an MCF fulfillment return via Fulfillment Outbound **v2020-07-01** (`createFulfillmentReturn`).
- Result: Confirmation that Amazon accepted the return.

#### `AMAZON_MCF_FEATURES_MARKETPLACE_FIND`: Find MCF marketplace features

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Return the static catalog of v2026 MCF `fulfillmentConfiguration.services` options. Does not call Amazon.
- Result: Static services catalog.

#### `AMAZON_MCF_FEATURES_SKU_FIND`: Find MCF SKU features

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Check whether a SKU is sellable and what quantity Amazon can fulfill, using `getOrderPreview` as a proxy. Not a full MCF order draft — use `AMAZON_MCF_ORDERS_PREVIEW` for that.
- Result: Preview-backed sellability and quantity per SKU.

#### Guide: Choose the country for a removal order

`AMAZON_FBA_REMOVAL_ORDERS_ADD` sends each removal order to the marketplace of the Seller account you select. To take the units from the fulfillment centers in one country, set `removeFromCountryCode` on the removal order to a 2-letter country code, such as `DE` or `CZ`. The country does not need its own marketplace connection in DataDoe.

If you omit `removeFromCountryCode`, DataDoe does not send a country to Amazon.

Amazon can cancel a removal order after it accepts the file. A successful Action does not mean that the units will ship. Check the order status in Seller Central.

#### Guide: India payment on delivery

Payment on delivery is available only for a connected India Seller account shipping to an address in India. Prepaid Multi-Channel Fulfillment (MCF) orders stay the default. Omit `paymentOnDelivery`, or set it to `false`, and do not send a line-item service price.

Preview the option with `AMAZON_MCF_ORDERS_PREVIEW` before you create an order. Set `includePaymentOnDelivery` to `true`. Amazon reports `delivery.paymentOnDelivery` as `ENABLED` or `DISABLED` on each offer, and includes any constraints. The preview does not create an order, collect payment, or complete delivery. DataDoe rejects a destination outside India. It also rejects a Seller connection that is not the India marketplace.

Create the order with `AMAZON_MCF_ORDERS_ADD`. Set `paymentOnDelivery` to `true` and send a price in Indian rupees (INR) on every line item, in `perUnitServicePrice`. Each line keeps its own amount. The amount must be greater than zero. DataDoe rejects a missing price and a price sent without `paymentOnDelivery` set to `true`. It also rejects a currency other than INR and a destination whose `countryCode` is not `IN`. It does not fill in a missing price or currency. A Seller connection that is not the India marketplace is rejected as well.

Amazon accepting the order means Amazon accepted the fulfillment request. Acceptance does not mean the customer paid, or that delivery is complete.

`AMAZON_MCF_FEATURES_MARKETPLACE_FIND` returns these same rules and does not call Amazon. REST `POST /api/v1/actions` and MCP `actions_start` use the same fields.

For example, preview payment on delivery:

```json
{
    "type": "AMAZON_MCF_ORDERS_PREVIEW",
    "sellerOrVendorId": "your-seller-id",
    "dryRun": true,
    "details": {
        "includePaymentOnDelivery": true,
        "destination": {
            "deliveryAddress": {
                "name": "Mary Major",
                "addressLine1": "Connaught Place",
                "city": "New Delhi",
                "postalCode": "110001",
                "countryCode": "IN"
            }
        },
        "lineItems": [
            {
                "product": { "productIdentifier": { "amazonSku": "SKU-1" } },
                "amount": { "unit": "EACHES", "value": "1" }
            }
        ]
    }
}
```

Create the order with `AMAZON_MCF_ORDERS_ADD` and these details. Send a separate INR price for each line:

```json
{
    "orders": [
        {
            "orderId": "india-order-1",
            "paymentOnDelivery": true,
            "fulfillmentConfiguration": {
                "serviceLevel": { "serviceTiers": ["STANDARD"] }
            },
            "destination": {
                "deliveryAddress": {
                    "name": "Mary Major",
                    "addressLine1": "Connaught Place",
                    "city": "New Delhi",
                    "postalCode": "110001",
                    "countryCode": "IN"
                }
            },
            "lineItems": [
                {
                    "lineItemId": "item-1",
                    "product": { "productIdentifier": { "amazonSku": "SKU-1" } },
                    "amount": { "unit": "EACHES", "value": "1" },
                    "fulfillmentConfiguration": {
                        "services": {
                            "delivery": {
                                "paymentOnDelivery": {
                                    "perUnitServicePrice": {
                                        "currencyCode": "INR",
                                        "amount": "14.99"
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    "lineItemId": "item-2",
                    "product": { "productIdentifier": { "amazonSku": "SKU-2" } },
                    "amount": { "unit": "EACHES", "value": "2" },
                    "fulfillmentConfiguration": {
                        "services": {
                            "delivery": {
                                "paymentOnDelivery": {
                                    "perUnitServicePrice": {
                                        "currencyCode": "INR",
                                        "amount": "20.00"
                                    }
                                }
                            }
                        }
                    }
                }
            ]
        }
    ]
}
```

### FBA inbound shipments

Create and manage FBA inbound plans, packing, placement, transportation and receiving reads on a Seller Central account. Each Action runs one live Amazon operation. Enable the required types in Settings > Actions. WRITE Actions require Read and write account access. Actions marked PII also require PII permission. Validate with `dryRun` before execution and review fees and shipment choices before confirming them. [Read Actions: FBA inbound](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound).

#### `AMAZON_FBA_INBOUND_PLANS_FIND`: Find FBA plans

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a list of inbound plans with minimal information. Amazon listInboundPlans, Fulfillment Inbound 2024-03-20. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: inboundPlans, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plans-find).
- Result: Amazon response fields: `inboundPlans`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLANS_ADD`: Create FBA plan

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Creates an inbound plan. An inbound plan contains all the necessary information to send shipments into Amazon's fufillment network. Amazon createInboundPlan, Fulfillment Inbound 2024-03-20. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: inboundPlanId, operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plans-add).
- Result: Amazon response fields: `inboundPlanId`, `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLANS_GET`: Get FBA plan

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Fetches the top level information about an inbound plan. Amazon getInboundPlan, Fulfillment Inbound 2024-03-20. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. No pagination input. Output: createdAt, inboundPlanId, lastUpdatedAt, marketplaceIds, name, packingOptions, placementOptions, shipments, sourceAddress, status. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plans-get).
- Result: Amazon response fields: `createdAt`, `inboundPlanId`, `lastUpdatedAt`, `marketplaceIds`, `name`, `packingOptions`, `placementOptions`, `shipments`, `sourceAddress`, `status`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLAN_BOXES_FIND`: Find FBA plan boxes

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a paginated list of box packages in an inbound plan. Amazon listInboundPlanBoxes, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: boxes, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plan-boxes-find).
- Result: Amazon response fields: `boxes`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLANS_CANCEL`: Cancel FBA plan

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Cancels an Inbound Plan. Charges may apply if the cancellation is performed outside of a void window. The window for Amazon Partnered Carriers is 24 hours for Small Parcel Delivery (SPD) and one hour for Less-Than-Truckload (LTL) carrier shipments. Amazon cancelInboundPlan, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plans-cancel).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLAN_ITEMS_FIND`: Find FBA plan items

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a paginated list of item packages in an inbound plan. Amazon listInboundPlanItems, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: items, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plan-items-find).
- Result: Amazon response fields: `items`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLAN_NAME_UPDATE`: Update FBA plan name

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Updates the name of an existing inbound plan. Amazon updateInboundPlanName, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: no response body, HTTP 204. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plan-name-update).
- Result: Amazon returns no response body on success. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PACKING_GROUP_BOXES_FIND`: Find FBA packing group boxes

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieves a page of boxes from a given packing group. These boxes were previously provided through the `setPackingInformation` operation. This API is used for workflows where boxes are packed before Amazon determines shipment splits. Amazon listPackingGroupBoxes, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: boxes, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-packing-group-boxes-find).
- Result: Amazon response fields: `boxes`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PACKING_GROUP_ITEMS_FIND`: Find FBA packing group items

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieves a page of items in a given packing group. Packing options must first be generated by the corresponding operation before packing group items can be listed. Amazon listPackingGroupItems, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: items, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-packing-group-items-find).
- Result: Amazon response fields: `items`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PACKING_INFORMATION_SET`: Set FBA packing information

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Sets packing information for an inbound plan. This should be called after an inbound plan is created to populate the box level information required for planning and transportation estimates. Amazon setPackingInformation, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-packing-information-set).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PACKING_OPTIONS_FIND`: Find FBA packing options

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieves a list of all packing options for an inbound plan. Packing options must first be generated by the corresponding operation before becoming available. Amazon listPackingOptions, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: packingOptions, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-packing-options-find).
- Result: Amazon response fields: `packingOptions`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PACKING_OPTIONS_GENERATE`: Generate FBA packing options

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Generates available packing options for the inbound plan. Amazon generatePackingOptions, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET, AMAZON_FBA_INBOUND_PACKING_OPTIONS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-packing-options-generate).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PACKING_OPTIONS_CONFIRM`: Confirm FBA packing options

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Confirms the packing option for an inbound plan. Amazon confirmPackingOption, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-packing-options-confirm).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLAN_PALLETS_FIND`: Find FBA plan pallets

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a paginated list of pallet packages in an inbound plan. An inbound plan will have pallets when the related details are provided after generating Less-Than-Truckload (LTL) carrier shipments. Amazon listInboundPlanPallets, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: pagination, pallets. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-plan-pallets-find).
- Result: Amazon response fields: `pagination`, `pallets`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLACEMENT_OPTIONS_FIND`: Find FBA placement options

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a list of all placement options for an inbound plan. Placement options must first be generated by the corresponding operation before becoming available. Amazon listPlacementOptions, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: pagination, placementOptions. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-placement-options-find).
- Result: Amazon response fields: `pagination`, `placementOptions`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLACEMENT_OPTIONS_GENERATE`: Generate FBA placement options

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Generates placement options for the inbound plan. Amazon generatePlacementOptions, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET, AMAZON_FBA_INBOUND_PLACEMENT_OPTIONS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-placement-options-generate).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PLACEMENT_OPTIONS_CONFIRM`: Confirm FBA placement options

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Confirms the placement option for an inbound plan. Once confirmed, it cannot be changed for the Inbound Plan. Amazon confirmPlacementOption, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-placement-options-confirm).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENTS_GET`: Get FBA shipment

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides the full details for a specific shipment within an inbound plan. The `transportationOptionId` inside `acceptedTransportationSelection` can be used to retrieve the transportation details for the shipment. Amazon getShipment, Fulfillment Inbound 2024-03-20. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. No pagination input. Output: amazonReferenceId, contactInformation, dates, destination, freightInformation, name, placementOptionId, selectedDeliveryWindow, selectedTransportationOptionId, selfShipAppointmentDetails, shipmentConfirmationId, shipmentId, source, status, trackingDetails. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipments-get).
- Result: Amazon response fields: `amazonReferenceId`, `contactInformation`, `dates`, `destination`, `freightInformation`, `name`, `placementOptionId`, `selectedDeliveryWindow`, `selectedTransportationOptionId`, `selfShipAppointmentDetails`, `shipmentConfirmationId`, `shipmentId`, `source`, `status`, `trackingDetails`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_BOXES_FIND`: Find FBA shipment boxes

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a paginated list of box packages in a shipment. Amazon listShipmentBoxes, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: boxes, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-boxes-find).
- Result: Amazon response fields: `boxes`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_CONTENT_UPDATE_PREVIEWS_FIND`: Find FBA shipment content update previews

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieve a paginated list of shipment content update previews for a given shipment. The shipment content update preview is a summary of the requested shipment content changes along with the transportation cost implications of the change that can only be confirmed prior to the expiry date specified. Amazon listShipmentContentUpdatePreviews, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: contentUpdatePreviews, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-content-update-previews-find).
- Result: Amazon response fields: `contentUpdatePreviews`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_CONTENT_UPDATE_PREVIEWS_GENERATE`: Generate FBA shipment content update previews

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Generate a shipment content update preview given a set of intended boxes and/or items for a shipment with a confirmed carrier. The shipment content update preview will be viewable with the updated costs and contents prior to confirmation. Amazon generateShipmentContentUpdatePreviews, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET, AMAZON_FBA_INBOUND_SHIPMENT_CONTENT_UPDATE_PREVIEWS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-content-update-previews-generate).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_CONTENT_UPDATE_PREVIEWS_GET`: Get FBA shipment content update preview

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieve a shipment content update preview which provides a summary of the requested shipment content changes along with the transportation cost implications of the change that can only be confirmed prior to the expiry date specified. Amazon getShipmentContentUpdatePreview, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. No pagination input. Output: contentUpdatePreviewId, expiration, requestedUpdates, transportationOption. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-content-update-previews-get).
- Result: Amazon response fields: `contentUpdatePreviewId`, `expiration`, `requestedUpdates`, `transportationOption`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_CONTENT_UPDATE_PREVIEWS_CONFIRM`: Confirm FBA shipment content update previews

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Confirm a shipment content update preview and accept the changes in transportation cost. Amazon confirmShipmentContentUpdatePreview, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-content-update-previews-confirm).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_DELIVERY_CHALLAN_GET`: Get FBA delivery challan

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provide delivery challan document for PCP transportation in IN marketplace. Amazon getDeliveryChallanDocument, Fulfillment Inbound 2024-03-20. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. No pagination input. Output: documentDownload. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-delivery-challan-get).
- Result: Amazon response fields: `documentDownload`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_DELIVERY_WINDOWS_FIND`: Find FBA delivery windows

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieves all delivery window options for a shipment. Delivery window options must first be generated by the `generateDeliveryWindowOptions` operation before becoming available. Amazon listDeliveryWindowOptions, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: deliveryWindowOptions, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-delivery-windows-find).
- Result: Amazon response fields: `deliveryWindowOptions`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_DELIVERY_WINDOWS_GENERATE`: Generate FBA delivery windows

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Generates available delivery window options for a given shipment. Amazon generateDeliveryWindowOptions, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET, AMAZON_FBA_INBOUND_DELIVERY_WINDOWS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-delivery-windows-generate).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_DELIVERY_WINDOWS_CONFIRM`: Confirm FBA delivery windows

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Confirms the delivery window option for chosen shipment within an inbound plan. A placement option must be confirmed prior to use of this API. Once confirmed, new delivery window options cannot be generated, but the chosen delivery window option can be updated before shipment closure. The window is used to provide the expected time when a shipment will arrive at the warehouse. All transportation options which have the program `CONFIRMED_DELIVERY_WINDOW` require a delivery window to be confirmed prior to transportation option confirmation. Amazon confirmDeliveryWindowOptions, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-delivery-windows-confirm).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_ITEMS_FIND`: Find FBA shipment items

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a paginated list of item packages in a shipment. Amazon listShipmentItems, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: items, pagination. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-items-find).
- Result: Amazon response fields: `items`, `pagination`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_NAME_UPDATE`: Update FBA shipment name

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Updates the name of an existing shipment. Amazon updateShipmentName, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: no response body, HTTP 204. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-name-update).
- Result: Amazon returns no response body on success. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_PALLETS_FIND`: Find FBA shipment pallets

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Provides a paginated list of pallet packages in a shipment. A palletized shipment will have pallets when the related details are provided after generating Less-Than-Truckload (LTL) carrier shipments. Amazon listShipmentPallets, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: pagination, pallets. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-pallets-find).
- Result: Amazon response fields: `pagination`, `pallets`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SELF_SHIP_APPOINTMENTS_CANCEL`: Cancel FBA self-ship appointments

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Cancels a self-ship appointment slot against a shipment. Only available in the following [marketplaces](https://developer-docs.amazon.com/sp-api/docs/marketplace-ids): MX, BR, EG, SA, AE, IN. Amazon cancelSelfShipAppointment, Fulfillment Inbound 2024-03-20. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-self-ship-appointments-cancel).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SELF_SHIP_APPOINTMENT_SLOTS_GET`: Get FBA self-ship appointment slots

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieves a list of available self-ship appointment slots used to drop off a shipment at a warehouse. Only available in the following [marketplaces](https://developer-docs.amazon.com/sp-api/docs/marketplace-ids): MX, BR, EG, SA, AE, IN. Amazon getSelfShipAppointmentSlots, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: pagination, selfShipAppointmentSlotsAvailability. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-self-ship-appointment-slots-get).
- Result: Amazon response fields: `pagination`, `selfShipAppointmentSlotsAvailability`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SELF_SHIP_APPOINTMENT_SLOTS_GENERATE`: Generate FBA self-ship appointment slots

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Initiates the process of generating the appointment slots list. Only available in the following [marketplaces](https://developer-docs.amazon.com/sp-api/docs/marketplace-ids): MX, BR, EG, SA, AE, IN. Amazon generateSelfShipAppointmentSlots, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET, AMAZON_FBA_INBOUND_SELF_SHIP_APPOINTMENT_SLOTS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-self-ship-appointment-slots-generate).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SELF_SHIP_APPOINTMENTS_SCHEDULE`: Schedule FBA self-ship appointments

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Confirms or reschedules a self-ship appointment slot against a shipment. Only available in the following [marketplaces](https://developer-docs.amazon.com/sp-api/docs/marketplace-ids): MX, BR, EG, SA, AE, IN. Amazon scheduleSelfShipAppointment, Fulfillment Inbound 2024-03-20. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: selfShipAppointmentDetails. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-self-ship-appointments-schedule).
- Result: Amazon response fields: `selfShipAppointmentDetails`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_SOURCE_ADDRESS_UPDATE`: Update FBA shipment source address

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Updates the source address of an existing shipment. The shipment source address can only be updated prior to the confirmation of the shipment carriers. As a result of the updated source address, existing transportation options will be invalidated and will need to be regenerated to capture the potential difference in transportation options and quotes due to the new source address. Amazon updateShipmentSourceAddress, Fulfillment Inbound 2024-03-20. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-source-address-update).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_TRACKING_UPDATE`: Update FBA shipment tracking

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Updates a shipment's tracking details. Amazon updateShipmentTrackingDetails, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-tracking-update).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_TRANSPORTATION_OPTIONS_FIND`: Find FBA transportation options

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Retrieves all transportation options for a shipment. Transportation options must first be generated by the `generateTransportationOptions` operation before becoming available. Amazon listTransportationOptions, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: pagination, transportationOptions. Next Actions: AMAZON_FBA_INBOUND_PLANS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-transportation-options-find).
- Result: Amazon response fields: `pagination`, `transportationOptions`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_TRANSPORTATION_OPTIONS_GENERATE`: Generate FBA transportation options

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Generates available transportation options for a given placement option. Amazon generateTransportationOptions, Fulfillment Inbound 2024-03-20. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET, AMAZON_FBA_INBOUND_TRANSPORTATION_OPTIONS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-transportation-options-generate).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_TRANSPORTATION_OPTIONS_CONFIRM`: Confirm FBA transportation options

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Confirms all the transportation options for an inbound plan. A placement option must be confirmed prior to use of this API. Once confirmed, new transportation options can not be generated or confirmed for the Inbound Plan. Amazon confirmTransportationOptions, Fulfillment Inbound 2024-03-20. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use inboundPlanId returned by PLANS_ADD or PLANS_FIND; shipmentId comes from PLANS_GET and is distinct from the FBA shipmentConfirmationId. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-transportation-options-confirm).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_ITEM_COMPLIANCE_DETAILS_FIND`: Find FBA item compliance details

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: List the inbound compliance details for MSKUs in a given marketplace. Supply raw MSKUs. DataDoe applies the required URL encoding. Amazon listItemComplianceDetails, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Reads live Amazon state. No pagination input. Output: complianceDetails. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-item-compliance-details-find).
- Result: Amazon response fields: `complianceDetails`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_ITEM_COMPLIANCE_DETAILS_UPDATE`: Update FBA item compliance details

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Update compliance details for a list of MSKUs. The details provided here are only used for the India (IN - A21TJRUUN4KGV) marketplace compliance validation. Amazon updateItemComplianceDetails, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-item-compliance-details-update).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_ITEM_LABELS_CREATE`: Create FBA item labels

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: For a given marketplace - creates labels for a list of MSKUs. Amazon createMarketplaceItemLabels, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Reads live Amazon state. No pagination input. Output: documentDownloads. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-item-labels-create).
- Result: Amazon response fields: `documentDownloads`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PREP_DETAILS_FIND`: Find FBA prep details

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Get preparation details for a list of MSKUs in a specified marketplace. Supply raw MSKUs. DataDoe applies the required URL encoding. Amazon listPrepDetails, Fulfillment Inbound 2024-03-20. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Reads live Amazon state. No pagination input. Output: mskuPrepDetails. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-prep-details-find).
- Result: Amazon response fields: `mskuPrepDetails`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_PREP_DETAILS_SET`: Set FBA prep details

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Set the preparation details for a list of MSKUs in a specified marketplace. Amazon setPrepDetails, Fulfillment Inbound 2024-03-20. WRITE access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: operationId. Next Actions: AMAZON_FBA_INBOUND_OPERATIONS_GET. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-prep-details-set).
- Result: Amazon response fields: `operationId`. Returns an operation ID. Pending work uses WAITING_EXTERNAL_PROCESSING while DataDoe observes the same operation. Wait for SUCCESS before the next workflow step. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_OPERATIONS_GET`: Get FBA operations

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Gets the status of the processing of an asynchronous API call. Amazon getInboundOperationStatus, Fulfillment Inbound 2024-03-20. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Reads live Amazon state. No pagination input. Output: operation, operationId, operationProblems, operationStatus. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-operations-get).
- Result: Amazon response fields: `operation`, `operationId`, `operationProblems`, `operationStatus`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_SHIPMENT_LABELS_GET`: Get FBA shipment labels

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Returns package/pallet labels for faster and more accurate shipment processing at the Amazon fulfillment center. Amazon getLabels, Fulfillment Inbound v0. WRITE access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use the FBA shipmentConfirmationId for legacy shipment paths. Query names retain Amazon capitalization. Changes Amazon workflow state; fees or irreversible choices may apply. Follow the seller's approval instructions. No pagination input. Output: payload, errors. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-shipment-labels-get).
- Result: Amazon response fields: `payload`, `errors`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_BILL_OF_LADING_GET`: Get FBA bill of lading

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Returns a bill of lading for a Less Than Truckload/Full Truckload (LTL/FTL) shipment. The getBillOfLading operation returns PDF document data for printing a bill of lading for an Amazon-partnered Less Than Truckload/Full Truckload (LTL/FTL) inbound shipment. Amazon getBillOfLading, Fulfillment Inbound v0. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use the FBA shipmentConfirmationId for legacy shipment paths. Query names retain Amazon capitalization. Reads live Amazon state. No pagination input. Output: payload, errors. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-bill-of-lading-get).
- Result: Amazon response fields: `payload`, `errors`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_LEGACY_SHIPMENTS_FIND`: Find FBA legacy shipments

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Returns a list of inbound shipments based on criteria that you specify. Amazon getShipments, Fulfillment Inbound v0. READ access. No PII permission required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use the FBA shipmentConfirmationId for legacy shipment paths. Query names retain Amazon capitalization. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: payload, errors. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-legacy-shipments-find).
- Result: Amazon response fields: `payload`, `errors`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_LEGACY_SHIPMENT_ITEMS_GET`: Get FBA legacy shipment items

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Returns a list of items in a specified inbound shipment. Amazon getShipmentItemsByShipmentId, Fulfillment Inbound v0. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use the FBA shipmentConfirmationId for legacy shipment paths. Query names retain Amazon capitalization. Reads live Amazon state. No pagination input. Output: payload, errors. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-legacy-shipment-items-get).
- Result: Amazon response fields: `payload`, `errors`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### `AMAZON_FBA_INBOUND_LEGACY_SHIPMENT_ITEMS_FIND`: Find FBA legacy shipment items

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Returns a list of items in a specified inbound shipment, or a list of items that were updated within a specified time frame. Amazon getShipmentItems, Fulfillment Inbound v0. READ access. No personal data required. Use an authorized Seller Central connection with the Amazon Fulfillment role. Use the FBA shipmentConfirmationId for legacy shipment paths. Query names retain Amazon capitalization. Reads live Amazon state. Returns one page; repeat filters with the unchanged returned continuation token. Output: payload, errors. Next Actions: AMAZON_FBA_INBOUND_PLANS_FIND. [Request example and workflow](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound#request-legacy-shipment-items-find).
- Result: Amazon response fields: `payload`, `errors`. Returns the direct Amazon response. Includes observation time, warnings and error details when applicable. Document operations include stored File IDs, download links and expiry times.

#### Guide: Plan, ship and recover

Follow [Actions: FBA inbound](https://www.datadoe.com/hub/docs/datadoe-actions/fba-inbound) for Pack First, Pack Later, India, carrier choices, documents and request examples.

Each Action submits one Amazon operation. Native arrays stay in that request and the Action counts as one execution item. List operations return one page. Repeat the original filters and returned token for the next page.

After an asynchronous write, keep the returned operation ID and wait for completion before continuing. DataDoe observes the same operation without submitting it again. If the outcome is unknown, reconcile live state before another write. The guide explains recovery with an operation ID and acknowledgment when no ID was saved.

Generated documents are retained for one week. Download links last at most 5 minutes. Read the original Action again to renew an accessible retained document's link without another Amazon request or Action charge.

### Amazon AWD

Send inventory to Amazon Warehousing and Distribution, track inbound shipments, replenish FBA from AWD and read live AWD inventory through Amazon Warehousing and Distribution API v2024-05-09. US Seller Central only. The AWD tables in DataDoe stay the source for reporting. Each Action runs one live Amazon operation; writes add short supporting reads. Enable the required types in Settings > Actions. WRITE Actions require Read and write account access. Validate with `dryRun` before execution. [Read Actions: Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).

#### `AMAZON_AWD_INBOUND_ELIGIBILITY_FIND`: Check AWD inbound eligibility

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Send the packages only. Returns overall and per-package eligibility, reasons and the preview time. Amazon returns INELIGIBLE with reasons on HTTP 200, so read the status. This does not check the origin, route or carrier. Amazon operation checkInboundEligibility. Next, create an inbound order. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_ORDERS_ADD`: Create AWD inbound order

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Creates a DRAFT order from the origin address, packages, optional reference ID and preferred region. The origin can be outside the US, such as a supplier in China; Amazon decides whether to accept the order. At most 150 unique SKUs and one expiration date per SKU. Returns the new order ID. Confirm within 90 days. Amazon operation createInbound. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. Next, read the order. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_ORDERS_GET`: Get AWD inbound order

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Returns status, packages, origin and the assigned destination. The shipment ID appears in destinationDetails once Amazon confirms the order. Amazon operation getInbound. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_ORDERS_UPDATE`: Update AWD inbound order

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Reads the current DRAFT order and replaces only the packages, origin or preferences you send. A non-DRAFT order is rejected before Amazon is called. After the update, DataDoe reads the order until validation ends, for a short time, and returns the latest destination. Amazon can change the destination, so review it before confirming. Amazon operation updateInbound. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_ORDERS_CONFIRM`: Confirm AWD inbound order

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Confirms a DRAFT order. DataDoe reads the order first and does not confirm another status. After Amazon accepts, DataDoe reads the order for the shipment ID. If the ID is still pending, the result has the order ID and the next read. Do not confirm again to get the shipment ID. Amazon operation confirmInbound. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. Next, get labels and send tracking. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_ORDERS_CANCEL`: Cancel AWD inbound order

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Cancels the order and its shipment. Amazon returns an error when the order can no longer be cancelled. Amazon operation cancelInbound. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_SHIPMENTS_FIND`: Find AWD inbound shipments

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Lists shipment summaries. Optional filters are shipment status and an updated range. Sort by update or creation time. Page size is 1 to 200. Repeat the same filters with the next token; a page can be empty and still have one. Use Get AWD inbound order for a known order ID. Amazon operation listInboundShipments. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_SHIPMENTS_GET`: Get AWD inbound shipment

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Returns the order ID, shipment status, addresses, tracking and ship-by date. skuQuantities SHOW adds expected and received quantities. Amazon operation getInboundShipment. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INBOUND_SHIPMENT_LABELS_GET`: Get AWD shipment labels

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Requests plain-paper PDF labels. While Amazon reports NOT_READY or GENERATING, DataDoe checks again for a short time. When the labels are GENERATED, DataDoe downloads them and stores each PDF as a DataDoe File. Read the Action with actions_get or GET /api/v1/actions/{actionId} for a new link; anyone holding the link can download the File until it expires, so keep it private. GENERATION_FAILED is an error. If the labels are still being generated, run the Action again later. The caller needs the Files permission. Amazon operation getInboundShipmentLabels. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the label status and the stored label Files. A status read adds a 5-minute downloadUrl to each File only for a reader with the Files permission; otherwise it adds the DOCUMENT_FILES_PERMISSION_REQUIRED warning. Action history has no links. The Amazon download URL is removed. Includes observation time, warnings and Amazon error details.

#### `AMAZON_AWD_INBOUND_SHIPMENT_TRANSPORT_DETAILS_UPDATE`: Update AWD shipment tracking

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Sends booking IDs and optional SCAC carrier codes. Send one entry per case for a small-parcel shipment, or one entry for a pallet shipment. DataDoe reads the shipment first and rejects more entries than cases. This does not book freight. Amazon Global Logistics needs a separate booking, and Partner Carrier Program shipments start in Seller Central. Amazon operation updateInboundShipmentTransportDetails. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_REPLENISHMENT_ORDERS_ADD`: Create AWD replenishment order

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Requests AWD to FBA replenishment by SKU and unit quantity. Confirmation is MANUAL unless you send AUTO, so you can review eligible quantities first. Returns the order ID and a short status check. Amazon validates the order asynchronously. Amazon operation createReplenishmentOrder. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. Next, read the order. For a MANUAL order, review the eligible quantities and confirm it only when it is ELIGIBLE. Amazon confirms an AUTO order itself, so read it later to track the transfer instead of confirming it. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_REPLENISHMENT_ORDERS_GET`: Get AWD replenishment order

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Returns status, requested and eligible products, rejection reasons, shipped quantities and outbound shipments. replenishmentEligibility compares requested and eligible units per SKU and marks a partially eligible order. Amazon operation getReplenishmentOrder. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_REPLENISHMENT_ORDERS_CONFIRM`: Confirm AWD replenishment order

- Access: Write
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Confirms a MANUAL order in ELIGIBLE status after you review its eligible quantities. Do not use it for an AUTO order, which Amazon confirms itself. DataDoe reads the order first and does not confirm another status or an order that Amazon already confirmed. A partially eligible order ships only the eligible units. Read the order afterwards to track execution. Amazon operation confirmReplenishmentOrder. A timeout or server error is ambiguous: read the order before sending the same write again. DataDoe does not resend it. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### `AMAZON_AWD_INVENTORY_FIND`: Find AWD inventory

- Access: Read
- Accounts: Sellers only
- Marketplaces: United States only.
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: US Seller Central only. Requires the Amazon role Amazon Warehousing and Distribution on a US Seller Central account. Uses Amazon Warehousing and Distribution API v2024-05-09. Returns on-hand and inbound totals per SKU. details SHOW adds the inventory breakdown and expiration details where Amazon has them. Optional SKU filter, sort order and page size 1 to 200. Repeat the same filters with the next token; a page can be empty and still have one. Amazon operation listInventory. See [Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).
- Result: Returns the Amazon response with observation time, request ID, warnings and Amazon error details. An HTTP 204 response has no body. Writes add the supporting reads DataDoe made, the order or shipment ID and the next step.

#### Guide: Send inventory to AWD

Follow [Actions: Amazon AWD](https://www.datadoe.com/hub/docs/datadoe-actions/amazon-awd).

1. `AMAZON_AWD_INBOUND_ELIGIBILITY_FIND` checks the packages. Read `status` and the reasons. Amazon returns INELIGIBLE on HTTP 200.
2. `AMAZON_AWD_INBOUND_ORDERS_ADD` creates a DRAFT order from the origin address and packages. The origin can be outside the US.
3. `AMAZON_AWD_INBOUND_ORDERS_UPDATE` changes a DRAFT order. Review the destination in the result.
4. `AMAZON_AWD_INBOUND_ORDERS_CONFIRM` confirms the DRAFT once. Confirm within 90 days. If the shipment ID is pending, read the order with `AMAZON_AWD_INBOUND_ORDERS_GET`. Do not confirm again.
5. `AMAZON_AWD_INBOUND_SHIPMENT_LABELS_GET` stores the box labels as DataDoe Files. Read the Action with `actions_get` for a download link. The link needs the Files permission.
6. `AMAZON_AWD_INBOUND_SHIPMENT_TRANSPORT_DETAILS_UPDATE` sends tracking for seller-managed transport. Amazon Global Logistics needs a separate booking. Partner Carrier Program shipments start in Seller Central.

Each order allows at most 150 unique SKUs and one expiration date per SKU. If a write times out, read the order before sending the write again. If a create times out, look for the draft in Seller Central, by `externalReferenceId` if you sent one. The shipment list cannot show a draft, so do not create the order again until you have checked.

#### Guide: Replenish FBA from AWD

Replenishment is separate from the inbound flow.

1. `AMAZON_AWD_INVENTORY_FIND` reads live AWD stock by SKU.
2. `AMAZON_AWD_REPLENISHMENT_ORDERS_ADD` requests units by SKU. Confirmation is MANUAL unless you send AUTO.
3. `AMAZON_AWD_REPLENISHMENT_ORDERS_GET` shows the status and `replenishmentEligibility`, including partial eligibility.
4. `AMAZON_AWD_REPLENISHMENT_ORDERS_CONFIRM` confirms an ELIGIBLE MANUAL order after you review it. Only eligible units ship. Read a CREATED or VALIDATING order again later. An INELIGIBLE order has nothing to confirm. Amazon confirms an AUTO order itself.

### External Fulfillment

Ship Seller Flex, Easy Ship and Self Delivery orders through External Fulfillment Shipping v2024-09-11. Read Seller Flex returns through External Fulfillment Returns v2024-09-11. The Returns (FBA and FBM) table is a separate export. Return reads do not require PII access. This is not Buy Shipping, FBA inbound, MCF or Vendor Direct Fulfillment. Each Action runs one live Amazon operation. Enable the required types in Settings > Actions. WRITE Actions require Read and write account access. Actions marked PII also require PII permission. Validate with `dryRun` before execution. [Read Actions: External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).

#### `AMAZON_EXTERNAL_FULFILLMENT_SHIPMENTS_FIND`: Find External Fulfillment shipments

- Access: Read
- Accounts: Sellers only
- Requires PII access: yes
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Requires PII access because a shipment can include a recipient. Use status ACCEPTED for new merchant-fulfilled shipments. Amazon has deprecated CREATED; do not use it to find new shipments. Optional filters are location, marketplace, channel name, last-updated range, page size and pagination token. Repeat the same filters when a page is empty but a next token is present. Amazon operation getShipments. Next, read one shipment. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_SHIPMENTS_GET`: Get External Fulfillment shipment

- Access: Read
- Accounts: Sellers only
- Requires PII access: yes
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Requires PII access. Returns line items, package IDs, shipment status, substatus and reason, channel and shipping type, and optional package tracking. Missing tracking is valid. Tracking details are returned by Amazon and cannot be sent on a write. Amazon operation getShipment. Next, confirm or reject the shipment. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_SHIPMENTS_CONFIRM`: Confirm External Fulfillment shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. An optional acknowledgement can name the accepted line items. This does not buy a shipping label. Amazon operation processShipment with operation CONFIRM. A timeout or server error is ambiguous: read the shipment before confirming again. Next, create packages. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_SHIPMENTS_REJECT`: Reject External Fulfillment shipment

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. This rejects the fulfillment shipment. It does not cancel an order and it does not cancel a Buy Shipping label. Amazon operation processShipment with operation REJECT. A timeout or server error is ambiguous: read the shipment before rejecting again. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_PACKAGES_ADD`: Add External Fulfillment packages

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Send at least one full package, including dimensions, weight and line-item quantities. Add serial numbers, hazmat labels, country of origin and item value when the program requires them. Easy Ship cross-border packages need country of origin and item value. Do not send tracking details. Amazon operation createPackages. Next, read shipping options or replace a package. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_PACKAGES_UPDATE`: Update External Fulfillment package

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Send the full package. This is not a partial update. Do not send tracking details. Amazon operation updatePackage. Next, read shipping options. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_PACKAGES_STATUS_UPDATE`: Update External Fulfillment package status

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Seller Flex uses status SHIPPED and is required only in the UK, Spain, France, Germany and Italy. Self Delivery and MFN Self Delivery require one allowed status, substatus and reason. Mark out for delivery and delivered on the same calendar day. If the attempt is on another day, send out for delivery again. Send updates only between 6 AM and 11:59 PM local time. Easy Ship updates status automatically, so this Action rejects Easy Ship. Amazon operation updatePackageStatus. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_SHIPPING_OPTIONS_FIND`: Find External Fulfillment shipping options

- Access: Read
- Accounts: Sellers only
- Requires PII access: yes
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Requires PII access because an option can include a handover address. An empty or null option list is valid when Amazon has no option yet. Amazon operation retrieveShippingOptions. Next, generate an invoice when the program requires one, or generate labels. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_INVOICES_GENERATE`: Generate External Fulfillment invoice

- Access: Write
- Accounts: Sellers only
- Requires PII access: yes
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Requires PII access because the invoice can contain a recipient. Easy Ship invoices are supported only for the India store. The invoice file is stored as a DataDoe File with an authenticated, expiring download. Amazon operation generateInvoice. Next, retrieve the invoice or generate labels. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_INVOICES_GET`: Get External Fulfillment invoice

- Access: Read
- Accounts: Sellers only
- Requires PII access: yes
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Requires PII access. Easy Ship invoices are supported only for the India store. The invoice file is stored as a DataDoe File with an authenticated, expiring download. Amazon operation retrieveInvoice. Next, generate labels. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_SHIPPING_LABELS_GENERATE`: Generate External Fulfillment shipping labels

- Access: Write
- Accounts: Sellers only
- Requires PII access: yes
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one shipment operation. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Requires PII access because a label can contain an address. operation GENERATE also retrieves labels that already exist. operation REGENERATE replaces them. Send at most 50 package IDs. Send the shipping option ID when Amazon requires one, and courier tracking only for a supported self-delivery label. A failure for one package is a partial result, not a full success. Label files are stored as DataDoe Files. Amazon operation generateShipLabels. Next, update package status only when the program requires it. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with document content and temporary download URLs removed, plus stored File IDs and authenticated download links. Includes observation time, warnings and Amazon error details. An HTTP 204 response has no body. Label results include each package status. A mixed label result is partial, not a full success.

#### `AMAZON_EXTERNAL_FULFILLMENT_RETURNS_FIND`: Find External Fulfillment returns

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one return read. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Lists returns from External Fulfillment Returns API version 2024-09-11. The Returns (FBA and FBM) table is a separate export. Optional filters are return location, RMA ID, status, reverse tracking ID, created range, page size and next token. A last-updated range also requires a return location and a status. Repeat the same filters when a page is empty but a next token is present. The return has no buyer name or address. DataDoe removes the one-time delivery password before it stores the result. Amazon operation listReturns. Next, read one return. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with one-time delivery passwords removed. Includes observation time, warnings and Amazon error details.

#### `AMAZON_EXTERNAL_FULFILLMENT_RETURNS_GET`: Get External Fulfillment return

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Seller Central only. One Action handles one return read. Requires the Amazon role Direct-to-Consumer Shipping (Restricted) on a Seller Central account. Reads one return from External Fulfillment Returns API version 2024-09-11. The result includes the return ID, merchant SKU, channel SKU, units, reason, type, status, marketplace order ID, fulfillment order ID, carrier and forward and reverse tracking IDs. A one-time delivery password is removed before the result is stored. Amazon operation getReturn. See [External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment).
- Result: Returns the Amazon response with one-time delivery passwords removed. Includes observation time, warnings and Amazon error details.

#### Guide: Confirm, pack, invoice and label

Follow [Actions: External Fulfillment](https://www.datadoe.com/hub/docs/datadoe-actions/external-fulfillment) for Seller Flex, Easy Ship, Self Delivery and an Easy Ship cross-border example.

Each Action submits one Amazon operation. List operations return one page. Repeat the original filters with the returned token. An empty page can still include a next token.

Return reads use listReturns and getReturn. A last-updated range needs a return location and a status. DataDoe stores the return without the one-time delivery password.

GENERATE retrieves labels that already exist. REGENERATE replaces them. A failure for one package is not a full success. Generated documents are retained for one week. Download links last at most 5 minutes. Read the original Action again to renew an accessible retained document's link without another Amazon request or Action charge.

If a write times out or Amazon returns a server error, read the shipment before sending that write again.

### Vendor purchase orders

Vendor accounts only. Purchase order lists, purchase order status, and shipment details stay in the warehouse tables. These Actions submit and retrieve live Retail Procurement and Direct Fulfillment operations, including invoice submission.

#### `AMAZON_VENDOR_PURCHASE_ORDERS_ACKNOWLEDGE`: Acknowledge vendor purchase order

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Acknowledge Retail Procurement purchase orders. A rejected line requires a rejection reason.
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_SHIPMENTS_SUBMIT`: Submit vendor shipment request

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Submit a Retail Procurement shipment request. Transaction type is New or Cancel.
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_SHIPMENT_CONFIRMATIONS_SUBMIT`: Submit vendor shipment confirmation

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Submit a Retail Procurement shipment confirmation (ASN).
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_SHIPMENT_LABELS_GET`: Get vendor shipment labels

- Access: Read
- Accounts: Vendors only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Download Retail Procurement shipping labels. Each query needs a date window, buyer reference, shipment id, or warehouse.
- Result: Label documents.

#### `AMAZON_VENDOR_TRANSACTIONS_GET`: Get vendor transaction status

- Access: Read
- Accounts: Vendors only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Read the status of a Retail Procurement submit transaction.
- Result: Transaction status.

#### `AMAZON_VENDOR_INVOICES_SUBMIT`: Submit vendor invoice

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Submit a Retail Procurement invoice or credit note. Amazon returns a transaction id.
- Result: Amazon transaction id.

### Vendor Direct Fulfillment

Vendor accounts only. Direct Fulfillment container labels are not an Action. Creating or retrieving Direct Fulfillment shipping labels, retrieving packing slips, and retrieving an India customer invoice return customer information. Those Actions require PII access, the same entitlement as Vendor Direct Fulfillment Orders PII.

#### `AMAZON_VENDOR_DF_ORDERS_ACKNOWLEDGE`: Acknowledge direct fulfillment order

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Acknowledge Direct Fulfillment orders. Status code is two digits, such as 00 (accept) or 03 (out of stock).
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_DF_SHIPPING_LABELS_CREATE`: Create direct fulfillment shipping label

- Access: Write
- Accounts: Vendors only
- Requires PII access: yes
- Max items: 10 (API) / 5 (MCP)
- Description: Create Direct Fulfillment shipping labels and receive them in the response.
- Result: Shipping label content.

#### `AMAZON_VENDOR_DF_SHIPPING_LABEL_REQUESTS_SUBMIT`: Request direct fulfillment shipping label

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Request Direct Fulfillment shipping labels. Amazon returns a transaction id.
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_DF_SHIPPING_LABEL_GET`: Get direct fulfillment shipping label

- Access: Read
- Accounts: Vendors only
- Requires PII access: yes
- Max items: 20 (API) / 10 (MCP)
- Description: Retrieve a Direct Fulfillment shipping label by purchase order number.
- Result: Shipping label content.

#### `AMAZON_VENDOR_DF_SHIPMENT_CONFIRMATIONS_SUBMIT`: Confirm direct fulfillment shipment

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Confirm a Direct Fulfillment shipment.
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_DF_SHIPMENT_STATUS_UPDATES_SUBMIT`: Update direct fulfillment shipment status

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Send a Direct Fulfillment shipment status update for Vendor Own Carrier.
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_DF_PACKING_SLIP_GET`: Get direct fulfillment packing slip

- Access: Read
- Accounts: Vendors only
- Requires PII access: yes
- Max items: 20 (API) / 10 (MCP)
- Description: Retrieve a Direct Fulfillment packing slip by purchase order number.
- Result: Packing slip content.

#### `AMAZON_VENDOR_DF_TRANSACTIONS_GET`: Get direct fulfillment transaction status

- Access: Read
- Accounts: Vendors only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Read the status of a Direct Fulfillment submit transaction.
- Result: Transaction status.

#### `AMAZON_VENDOR_DF_INVOICES_SUBMIT`: Submit direct fulfillment invoice

- Access: Write
- Accounts: Vendors only
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Submit a Direct Fulfillment invoice. Amazon returns a transaction id.
- Result: Amazon transaction id.

#### `AMAZON_VENDOR_DF_CUSTOMER_INVOICE_GET`: Get direct fulfillment customer invoice

- Access: Read
- Accounts: Vendors only
- Marketplaces: India only.
- Requires PII access: yes
- Max items: 20 (API) / 10 (MCP)
- Description: Retrieve an India Direct Fulfillment customer invoice by purchase order number.
- Result: Customer invoice file.

### Balances and payouts

Sellers only. These Actions read Seller Central balances and payouts. They do not change the Amazon account. A read Action can run when the account access level is **Read only**.

Amazon allows 0.5 requests per second, so each extra query adds about two seconds. Each query returns one page. Pass `nextToken` with the same other fields to get the next page. Omit store ids to include every store Amazon returns for the connection region.

A balance amount uses `currencyCode` and `currencyAmount`. A payout amount uses `unit` and `value`, and can be null when the payout status is `NO_PAYOUT`. A current balance includes `lastUpdatedTime`. A past balance includes `asOfDate`, such as `2026-10-01` for 1 October 2026. Payout history needs `createdAfter` unless you set `payoutId`.

#### `AMAZON_FINANCES_BALANCES_FIND`: Find Seller Central balances

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: List Seller Central balances. Filter by store, balance type, account type, and a past date. Omit the filters for the current balances. Each query returns one page of up to 500 balances.
- Result: Balances with currency, amount, nested available and reserved amounts, and `lastUpdatedTime` or `asOfDate`.

#### `AMAZON_FINANCES_PAYOUTS_FIND`: Find Seller Central payouts

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: List Seller Central payouts by payout id, or by the time they were created. Set `createdAfter`, and set `createdBefore` only when it is later than `createdAfter`. Each query returns one page.
- Result: Payouts with status, type, amount, payment method, and account tail.

#### `AMAZON_FINANCES_EXPECTED_PAYOUTS_FIND`: Find expected Seller Central payouts

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: List upcoming Seller Central payouts. Filter by store and account type, or omit both filters. Each query returns one page.
- Result: Expected payouts with status, amount, payment method, and `nextToken` when another page is available.

### Action items and plans

Sellers only. These Actions list, read, and dismiss Amazon action items, and list, read, preview, and create action plans. Action items are available in North America, Europe, and the Far East. Action plans are available in North America and Europe.

A list query returns one page of up to 20 results. Pass `pageToken` from `pagination.nextToken` with the same other fields to get the next page. Plan lists do not support `previousToken`.

Dismiss marks an item `DISMISSED`. It does not delete the item. Snooze is not available. Preview returns a plan and does not create or run it. Create runs the plan, and these APIs cannot cancel it. Do not send plan inputs. Amazon derives them. Store ids as the opaque strings Amazon returns.

#### `AMAZON_ACTION_ITEMS_FIND`: Find action items

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: List Amazon action items. Filter by status, classification, type, store, and last updated time. Each query returns one page of up to 20 items. Pass pageToken with the same other fields for the next page.
- Result: Action items and a page token when another page is available.

#### `AMAZON_ACTION_ITEMS_GET`: Get action item

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Read action items by id. Store each id as Amazon returned it. Do not parse or construct it.
- Result: The action item, including any extra datasets you requested.

#### `AMAZON_ACTION_ITEMS_DISMISS`: Dismiss action item

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Dismiss action items. You can include a reason of not applicable or not interested. The item stays in Amazon with status dismissed. Snooze is not available.
- Result: The action item id and its status after dismissal.

#### `AMAZON_ACTION_PLANS_FIND`: Find action plans

- Access: Read
- Accounts: Sellers only
- Marketplaces: North America and Europe only.
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: List action plans, newest first. Filter by status, plan template, associated action item, and created time. Each query returns one page of up to 20 plans. Pass pageToken with the same other fields for the next page.
- Result: Action plans and a page token when another page is available.

#### `AMAZON_ACTION_PLANS_GET`: Get action plan

- Access: Read
- Accounts: Sellers only
- Marketplaces: North America and Europe only.
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Read an action plan by its id. Include steps to return each step with its inputs and outputs.
- Result: The action plan, and its steps when you ask for them.

#### `AMAZON_ACTION_PLANS_PREVIEW`: Preview action plan

- Access: Read
- Accounts: Sellers only
- Marketplaces: North America and Europe only.
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Preview an action plan from a plan template. Amazon returns the plan and does not create or run it. Do not send plan inputs. Amazon derives them. Set the action item and its resolution together when the plan comes from an action item.
- Result: The plan Amazon would create, without creating it.

#### `AMAZON_ACTION_PLANS_ADD`: Create action plan

- Access: Write
- Accounts: Sellers only
- Marketplaces: North America and Europe only.
- Requires PII access: no
- Max items: 20 (API) / 10 (MCP)
- Description: Create an action plan from a plan template and run it. Preview it first. Do not send plan inputs. Amazon derives them. These APIs cannot cancel the plan. Set the action item and its resolution together when the plan comes from an action item.
- Result: The created plan.

## Amazon Ads

Amazon Ads Action models and flows follow the structure shown in the [Amazon Ads API documentation](https://advertising.amazon.com/API/docs/en-us/guides/campaign-management/entities/overview#entity-relationships).

### Campaign management

#### `AMAZON_ADS_CAMPAIGNS_ADD`: Add campaign

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Add Amazon Ads campaigns
- Result: Created campaign entities. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_CAMPAIGNS_UPDATE`: Update campaign

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Update Amazon Ads campaigns
- Result: Updated campaigns and the rule response from Amazon when the Action writes a ROAS target. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_CAMPAIGNS_REMOVE`: Remove campaign

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Remove Amazon Ads campaigns
- Result: Empty response. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_CAMPAIGNS_FIND`: Find campaigns

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads campaigns
- Result: Full model of found campaigns.

#### `AMAZON_ADS_AD_GROUPS_ADD`: Add ad group

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Add Amazon Ads ad groups
- Result: Created ad group entities. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_GROUPS_UPDATE`: Update ad group

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Update Amazon Ads ad groups
- Result: Full model of updated ad groups. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_GROUPS_REMOVE`: Remove ad group

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Remove Amazon Ads ad groups
- Result: Empty response. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_GROUPS_FIND`: Find ad groups

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads ad groups
- Result: Full model of found ad groups.

#### `AMAZON_ADS_TARGETS_ADD`: Add target

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Add Amazon Ads targets
- Result: Created target entities. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_TARGETS_UPDATE`: Update target

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Update Amazon Ads targets
- Result: Full model of updated targets. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_TARGETS_REMOVE`: Remove target

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Remove Amazon Ads targets
- Result: Empty response. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_TARGETS_FIND`: Find targets

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads targets
- Result: Full model of found targets.

#### `AMAZON_ADS_ADS_ADD`: Add ad

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Add Amazon Ads ads. Sponsored Products feature videos attach to an existing product ad. Use AMAZON_ADS_AD_EXTENSIONS_ADD.
- Result: Created ad entities. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_ADS_UPDATE`: Update ad

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Update Amazon Ads ads
- Result: Full model of updated ads. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_ADS_REMOVE`: Remove ad

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Remove Amazon Ads ads
- Result: Empty response. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_ADS_FIND`: Find ads

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads ads
- Result: Full model of found ads.

#### `AMAZON_ADS_AD_ASSOCIATIONS_ADD`: Add ad association

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Add Amazon Ads ad associations
- Result: Created ad association entities. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_ASSOCIATIONS_UPDATE`: Update ad association

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Update Amazon Ads ad associations
- Result: Full model of updated ad associations. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_ASSOCIATIONS_REMOVE`: Remove ad association

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Remove Amazon Ads ad associations
- Result: Empty response. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_ASSOCIATIONS_FIND`: Find ad associations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads ad associations
- Result: Full model of found ad associations.

#### `AMAZON_ADS_AD_EXTENSIONS_ADD`: Add ad extension

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 25 (MCP)
- Description: Amazon does not support creating Sponsored Products VIDEO ad extensions through the Ads API, so DataDoe rejects this Action when you validate it and charges no AI Tokens. Attach the video in the Amazon Ads console.
- Result: Created ad extension IDs and any item errors. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_EXTENSIONS_UPDATE`: Update ad extension

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 25 (MCP)
- Description: Enable or pause an existing ad extension by adExtensionId. This does not change the video, title, or description, and it does not create a replacement.
- Result: Updated ad extension IDs and any item errors. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_AD_EXTENSIONS_FIND`: Find ad extensions

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads ad extensions. An empty list is a successful read. It is not an authorization failure, and it does not prove that a later create will be unique.
- Result: Matching ad extensions, with nextToken when more remain.

#### `AMAZON_ADS_PORTFOLIOS_ADD`: Add portfolio

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Add Amazon Ads portfolios
- Result: Created portfolio entities. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_PORTFOLIOS_UPDATE`: Update portfolio

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 250 (API) / 25 (MCP)
- Description: Update Amazon Ads portfolios
- Result: Full model of updated portfolios. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_PORTFOLIOS_FIND`: Find portfolios

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads portfolios
- Result: Full model of found portfolios.

#### Guide: Find with many IDs

Amazon accepts up to 100 IDs in one ID filter (`campaignIdFilter`, `adGroupIdFilter`, `adIdFilter`, `targetIdFilter`, `portfolioIdFilter`, `adAssociationIdFilter`, `adExtensionIdFilter`). In `AMAZON_ADS_CAMPAIGNS_FIND`, `AMAZON_ADS_AD_GROUPS_FIND`, `AMAZON_ADS_TARGETS_FIND`, `AMAZON_ADS_ADS_FIND`, `AMAZON_ADS_AD_ASSOCIATIONS_FIND`, and `AMAZON_ADS_AD_EXTENSIONS_FIND`, one ID filter can have more IDs. DataDoe queries the IDs in groups of 100 and returns up to `maxResults` results (100 by default, 1000 for ad extensions). If there are more results, the response has a `nextToken`. Send it with the same query to get the next page. Only one ID filter per request can have more than 100 IDs. Split other large ID filters into several Actions. These FIND Actions count as 1 item per call, so a longer ID list in that one filter does not add AI Tokens. Reads that count each identifier, such as listing lookups, cost less when the identifiers are in one Action.

#### Guide: Sponsored Products feature videos

Sponsored Products feature videos are ad extensions on an existing product ad. Amazon does not support creating them through the Ads API: it rejects every `AMAZON_ADS_AD_EXTENSIONS_ADD` request with `FIELD_VALUE_IS_EMPTY` and `ACTION_NOT_SUPPORTED`, even for a video that can be attached in the Amazon Ads console. DataDoe rejects the Action when you validate it, and it does not charge AI Tokens. Attach the video in the Amazon Ads console. Do not use `AMAZON_ADS_ADS_ADD` for it.

The request format below is kept for reference until Amazon documents a working create. Send one extension per video. Three videos on one product ad are three items. Each item needs the existing `adId` and `adGroupId`, `adProduct: "SPONSORED_PRODUCTS"`, `adExtensionType: "VIDEO"`, `state` `ENABLED` or `PAUSED`, `marketplaceScope: "SINGLE_MARKETPLACE"`, and `marketplaces: ["US"]`.

`adExtensionSettings.videoExtension` takes `videoType: "SPOTLIGHT"`, the registered `assetId` and `assetVersion`, and an optional feature title (`headline`, at most 3 words and 15 characters) and `description`. Amazon's create schema does not publish these video fields. DataDoe forwards them. A successful asset registration does not prove the video is approved for Sponsored Products. A read of existing extensions does not guarantee the next create is unique.

`AMAZON_ADS_AD_EXTENSIONS_UPDATE` enables or pauses an extension by `adExtensionId`. It does not change the video, title, or description, and it does not create a replacement. There is no remove Action. `AMAZON_ADS_AD_EXTENSIONS_FIND` returns the extensions that match the query, including `nextToken` when more remain. An empty list is a successful read.

```json
{
  "adExtensions": [
    {
      "adProduct": "SPONSORED_PRODUCTS",
      "adExtensionType": "VIDEO",
      "adGroupId": "ad-group-id",
      "adId": "ad-id",
      "state": "ENABLED",
      "marketplaceScope": "SINGLE_MARKETPLACE",
      "marketplaces": ["US"],
      "adExtensionSettings": {
        "videoExtension": {
          "videoType": "SPOTLIGHT",
          "assetId": "amzn1.assetlibrary.asset1.example",
          "assetVersion": "version_v1",
          "headline": "Soft texture",
          "description": "Close-up of the product texture."
        }
      }
    }
  ]
}
```

#### Guide: Sponsored Brands campaigns

`AMAZON_ADS_CAMPAIGNS_ADD` for `SPONSORED_BRANDS` uses the brand entity ID (`ENTITY…`) as `brandId`: `AMAZON_ADS_BRANDS_FIND.brandEntityId`, the same value as `AMAZON_ADS_CAMPAIGNS_FIND.brandId`. Do not send the `A…` `brandId` from brands FIND. `brandId` is required for sellers and optional for Vendor Central accounts. Use `kpi: "CLICKS"`, `bidStrategy: "MANUAL"` (or omit it), and exactly one `DAILY` or `LIFETIME` budget. Placement adjustments support `HOME_PAGE`, `PRODUCT_PAGE`, and `REST_OF_SEARCH` only.

Manual vs theme targeting is locked when the campaign is created. On `AMAZON_ADS_CAMPAIGNS_ADD`, omit `smartDefault` or set it to `"MANUAL"`. DataDoe sends manual targeting, so the campaign can take product and keyword targets. Set `smartDefault` to `"TARGETING"` to use theme targets. Theme targeting blocks product targets. Send one value, not a list.

Do not set `smartDefault` on `AMAZON_ADS_CAMPAIGNS_UPDATE`. Campaigns that already exist keep their targeting. To change manual vs theme targeting, create a new campaign.

#### Guide: Sponsored Brands ads

`AMAZON_ADS_ADS_ADD` for `SPONSORED_BRANDS` (`adType: "COMPONENT"`) supports three formats: product collection (`creative.componentCreative.productCollectionSettings`), video (`creative.componentCreative.productVideoSettings`), and Store Spotlight (`creative.componentCreative.storeSpotlightSettings`). Every ad needs `adGroupId`, `name`, and `state`.

- Product collection: created as an Amazon Manual Collection ad. `brand` (at most 30 characters), at most one `brandLogos` entry, at most one headline of at most 32 characters (sent as the ad title; Amazon generates one when omitted), and 3–10 product ASINs. `landingPage` can be `STORE` (with a Store `landingPageUrl`) or `ASIN_LIST` (a Store URL is used as the Store page; otherwise the page lists the product ASINs, and `landingPageAsins`, if sent, must match them). `customImages`, `CUSTOM_URL` landing pages, and `creativePropertiesToOptimize` are not supported.
- Video: exactly one `videos` entry and one product ASIN. The ad lands on the product detail page.

- Store Spotlight: `landingPage`, optional `headline`, `brandName`, `brandLogoAssetID`, and `subpages` with `pageTitle`, `asin`, and `url`. This creates an ad. It does not change the storefront. Use `AMAZON_ADS_BRAND_STORE_PAGES_UPDATE` to edit the store.

`AMAZON_ADS_ADS_UPDATE` for Sponsored Brands ads changes `name` and `state`. A Store Spotlight creative version uses `creative.storeSpotlight` only (`brandName`, `headline`, `brandLogoAssetId`, and `subpages`). Other creative changes are not supported. Targets can be added to a Sponsored Brands ad group only after it has at least one ad.

#### Guide: Sponsored Display ad groups

Set the bid optimization of a Sponsored Display ad group with `optimization.goalSettings.kpi` on `AMAZON_ADS_AD_GROUPS_ADD`:

| `kpi`       | Optimization                            |
| ----------- | --------------------------------------- |
| `PURCHASES` | Conversions                             |
| `CLICKS`    | Page visits (Amazon default if omitted) |
| `REACH`     | Viewable impressions                    |

`optimization` accepts only `bidStrategy`, `budgetSettings`, and `goalSettings.kpi`; other keys (for example `bidOptimization`) are rejected. Amazon may ignore a changed KPI on `AMAZON_ADS_AD_GROUPS_UPDATE`, so check it with `AMAZON_ADS_AD_GROUPS_FIND`. If it did not change, create a new ad group with the right KPI. Optimization cannot be set on Sponsored Display campaigns.

#### Guide: Sponsored Display ads

`AMAZON_ADS_ADS_ADD` for `SPONSORED_DISPLAY` (`adType: "COMPONENT"`) creates product ads. Each ad advertises exactly one product: `creative.sku`, `creative.asin`, or `creative.componentCreative.responsiveEcommerceSettings.products[0]` with `productId` and `productIdType`. Send one ad item per product. Amazon builds the creative from the product detail page, so custom creative settings (logos, headlines, images, `assetBasedCreativeSettings`) are not supported. Sellers advertise SKUs; for Seller Central accounts an ASIN is resolved to a SKU from synced listings data. Vendors advertise ASINs. Do not send `marketplaces`, `marketplaceScope`, `marketplaceConfigurations`, or product `marketplaceSettings`; the marketplace comes from the Ads profile.

#### Guide: Mixed ad products in add, update, and remove actions

Amazon does not accept campaigns, ad groups, ads, or targets from different ad products in one write request. Add, update, and remove actions can still mix them: DataDoe splits the items by `adProduct` and sends one request per product. If one of these requests fails, only its items fail. Add items always carry `adProduct`. On update and remove, `adProduct` is optional. If an item has no `adProduct`, DataDoe looks it up by ID; an ID that is not found for the Ads profile fails only that item. On `AMAZON_ADS_CAMPAIGNS_UPDATE`, DataDoe checks a supplied `adProduct` against the campaign before writing. If they differ, only that item fails with `AD_PRODUCT_CONFLICT`. If Amazon does not answer the lookup or the check, only that item fails with `AD_PRODUCT_VERIFICATION_UNAVAILABLE` and nothing is sent for it; retry it later. Update and remove results list each item with its index in the request, in request order. Amazon confirmed only the items in `success` and, for items in `partialSuccess`, the changes listed there. Any other item may still have changed, whatever its error code, unless its message says that nothing was sent. For example, `EXECUTION_ERROR` means that DataDoe has no result from Amazon for that item, often after throttling or a timeout. A failed result can also have only the action error `code` and `message`, without item lists. Then DataDoe has no result for any item, and any of them may have changed. Before you retry an item that Amazon did not confirm, check it with the matching find action, such as `AMAZON_ADS_CAMPAIGNS_FIND`.

#### Guide: Review Requests campaigns

Review Requests are paid Sponsored Products campaigns with `goal: "ENGAGEMENT"`. They are separate from order review requests (`AMAZON_ORDERS_SOLICITATION_FEEDBACK_SEND`). Amazon decides which products can run and pauses a campaign at Amazon's review limit. DataDoe does not read or check review counts.

Use a US Ads profile (marketplace `ATVPDKIKX0DER`). Canada, Mexico, and other marketplaces are rejected. Sending `marketplaces: ["US"]` does not change a connection in another country.

Create the campaign in this order. Each step is its own Action. If a later Action fails, the earlier creates stay in Amazon.

1. `AMAZON_ADS_CAMPAIGNS_ADD` with `adProduct: "SPONSORED_PRODUCTS"`, `goal: "ENGAGEMENT"`, `marketplaceScope: "SINGLE_MARKETPLACE"`, `marketplaces: ["US"]`, manual bidding, and one daily budget. Also send `name`, `state`, and `startDateTime`. Leave `autoCreateTargets` unset or set it to `false`.
2. `AMAZON_ADS_AD_GROUPS_ADD` with that `campaignId` and `defaultBid`. The Action maps `defaultBid` to Amazon's bid.
3. `AMAZON_ADS_TARGETS_ADD` with one positive theme target for that ad group: `targetDetails.themeTarget.matchType: "INTERESTED_AUDIENCE"`. The ad group needs this target to serve. It is not one of the four Sponsored Products automatic theme targets.
4. `AMAZON_ADS_ADS_ADD` with `adType: "COMPONENT"` and one ASIN in `creative.componentCreative.customerActionSettings`. `customerActionType` is `REVIEW_REQUEST` and `productIdType` is `ASIN`. Sellers and vendors both send an ASIN. Add one ad per ASIN.

`AMAZON_ADS_CAMPAIGNS_FIND` can send `goalFilter.include: ["ENGAGEMENT"]`. The response keeps the fields Amazon returns, including goal, state, and delivery status. Leave `goalFilter` unset to keep the usual Sponsored Products search.

You can change `state` and the daily budget. You cannot change the goal, the target match type, or the ad's customer action and ASIN. To advertise another ASIN, add a new ad. Removing the required target stops the ad group from serving.

Amazon enables Review Requests per advertiser. If the account or product is not enabled, the Action returns Amazon's error. Review performance stays in the Amazon Ads console until Amazon includes it in the reporting API.

#### Guide: Sponsored Products Auto campaigns

Automatic vs manual targeting is locked when the campaign is created. Use `AMAZON_ADS_CAMPAIGNS_ADD` with `targetingType: "AUTO"` (preferred) or `autoCreationSettings.autoCreateTargets: true`. Then create an ad group and at least one product ad. Amazon creates the four Auto theme targets (Close Match, Loose Match, Substitutes, Complements). List them with `AMAZON_ADS_TARGETS_FIND` and optionally set bids with `AMAZON_ADS_TARGETS_UPDATE` or `AMAZON_ADS_SP_BID_RECOMMENDATIONS_FIND`. Amazon does not allow creating these targets, so `AMAZON_ADS_TARGETS_ADD` rejects positive `THEME` targets with these match types. `INTERESTED_AUDIENCE` is a separate Review Requests target. See Review Requests campaigns.

Do not set `targetingType` or `autoCreationSettings` on `AMAZON_ADS_CAMPAIGNS_UPDATE`. To change Auto vs Manual, create a new campaign.

#### Guide: Sponsored Products keyword and product targets

In a manual Sponsored Products campaign, keep positive keyword targets and positive product targets in separate ad groups. Amazon can reject product targets added to an ad group that already has keyword targets, and every item of an `AMAZON_ADS_TARGETS_ADD` Action that adds both types to the same ad group. Amazon reports these as `FIELD_VALUE_NOT_UNIQUE` duplicates even when `AMAZON_ADS_TARGETS_FIND` shows no matching target.

To add ASIN targets to a campaign that has a keyword ad group, create another ad group with `AMAZON_ADS_AD_GROUPS_ADD` and add its product ads. Then send only product targets for that ad group in `AMAZON_ADS_TARGETS_ADD`.

#### Guide: Campaign updates

Every item of `AMAZON_ADS_CAMPAIGNS_UPDATE` needs `campaignId`. Send only the fields you want to change, such as `state`, `name`, `budgets`, or bid settings.

`adProduct` is optional. When you leave it out, DataDoe looks up the campaign's ad product by `campaignId`. When you send it, it must be the campaign's current ad product. DataDoe uses it to route the update and checks it against the campaign before writing. If it differs, only that item fails with `AD_PRODUCT_CONFLICT`. If Amazon does not answer the lookup or the check, with or without `adProduct`, only that item fails with `AD_PRODUCT_VERIFICATION_UNAVAILABLE` and nothing is sent for it; retry it later. A campaign's ad product cannot change.

You set `autoCreationSettings`, `targetingType`, `smartDefault`, `brandId`, `marketplaceScope`, and `salesChannel` when you create a campaign. An update cannot change them. To change them, create a new campaign.

Some update fields have conditions:

- To stop future automatic videos on a US-only Sponsored Products campaign, send `adProduct` as `SPONSORED_PRODUCTS` and `optOuts.videoExtension` as `["AUTO_ASSEMBLED"]`. Send `[]` to allow new videos. Existing videos keep serving. Use the Ads console if other opt-out settings are present.
- `roasTarget` and `offAmazonBudgetControlStrategy` apply only to Sponsored Products
- `audienceBidAdjustments` applies to Sponsored Products and Sponsored Brands. For the number of boosts a campaign can have, see Campaigns with several audience bid boosts
- a `goal` other than `ENGAGEMENT` needs an explicit `kpi`, and DataDoe does not send the goal
- `endDateTime: null` removes the end date

You cannot set or change `ENGAGEMENT`. On a US Review Requests campaign, a goal change fails only that item with `REVIEW_REQUESTS_RESTRICTED`, and the other campaigns are still updated. An item can list more than one error, such as `AD_PRODUCT_CONFLICT` and `REVIEW_REQUESTS_RESTRICTED`. Amazon confirmed only the campaigns in `success` and the changes listed in `partialSuccess`. Any other campaign may still have changed, whatever its error code, unless its message says that nothing was sent. For example, a timeout can return `EXECUTION_ERROR` or `CAMPAIGN_UPDATE_FAILED`. An update can also fail with only the action error `code` and `message`, and then any of its campaigns may have changed. Check every unconfirmed campaign with `AMAZON_ADS_CAMPAIGNS_FIND` before you retry it. For ROAS targets, see Sponsored Products ROAS targets.

```json
{
    "type": "AMAZON_ADS_CAMPAIGNS_UPDATE",
    "sellerOrVendorId": "11111111-1111-4111-8111-111111111111",
    "dryRun": true,
    "details": {
        "campaigns": [
            {
                "campaignId": "123456789012345",
                "adProduct": "SPONSORED_PRODUCTS",
                "state": "PAUSED"
            },
            {
                "campaignId": "234567890123456",
                "name": "Brand defense"
            }
        ]
    }
}
```

#### Guide: Campaigns with several audience bid boosts

Set the audience bid boosts of a campaign with `audienceBidAdjustments`. A Sponsored Products campaign that runs in the US marketplace alone can have up to 10 boosts. Any other Sponsored Products campaign can have one. A Sponsored Brands campaign can also have one, and you set it with `AMAZON_ADS_CAMPAIGNS_UPDATE` after the campaign exists.

To send more than one boost, use a US Ads connection and list each audience once. On `AMAZON_ADS_CAMPAIGNS_ADD`, also set `marketplaceScope: "SINGLE_MARKETPLACE"` and `marketplaces: ["US"]`. On `AMAZON_ADS_CAMPAIGNS_UPDATE`, DataDoe checks the marketplace of the campaign before it sends the item. If the campaign cannot have several boosts, the item fails with `MULTIPLE_AUDIENCE_BOOSTS_UNSUPPORTED` and DataDoe sends nothing for it.

An update that sets `bidStrategy`, `placementBidAdjustments`, `audienceBidAdjustments`, or `creativeBidAdjustments` can remove all but one boost from a campaign with two or more boosts. Before you change one of these fields on such a campaign, read it with `AMAZON_ADS_CAMPAIGNS_FIND`. Then send every current boost in `audienceBidAdjustments`, together with any boost you add. The current boosts are in `optimizations.bidSettings.bidAdjustments.audienceBidAdjustments`.

DataDoe also reads the current boosts before it sends one of these updates. If the campaign has two or more and the update leaves one out, the item fails with `CAMPAIGN_AUDIENCE_BOOSTS_AT_RISK` and DataDoe sends nothing for it. The error lists the current boosts. DataDoe sends updates without these fields, such as budget, name, or state changes, as usual. The same applies to a `roasTarget` item whose only bid setting is `bidStrategy: "RULE_BASED"` when the campaign already uses rule-based bidding, because DataDoe does not send that strategy again.

Amazon has not turned on several boosts for every Amazon Ads account. When the account does not have them, Amazon rejects an item that sends more than one boost with `FEATURE_NOT_AVAILABLE`. A rejected update leaves the campaign as it was. Send one boost, or make the change in the Amazon Ads console. A campaign on such an account can still have two or more boosts that were set outside DataDoe. Change `bidStrategy` and the bid adjustments of that campaign in the Amazon Ads console, because Amazon rejects an update that lists every boost and DataDoe does not send one that leaves a boost out.

To turn a boost off, send it with `percentage: 0`. It still counts as a boost, so keep it in later updates. To remove a boost from a campaign with two or more, use the Amazon Ads console.

Put all changes to these fields for one campaign in one item. If an earlier item in the same Action sets them for that campaign, DataDoe does not send the later item, and it fails with `CAMPAIGN_AUDIENCE_BOOSTS_AT_RISK`. A `roasTarget` item with `bidStrategy: "RULE_BASED"` counts, even when the campaign already uses rule-based bidding.

If DataDoe cannot read the campaign, its current boosts, or the marketplace it needs to check, the item fails with `CAMPAIGN_AUDIENCE_BOOSTS_UNVERIFIED` and DataDoe sends nothing for it. Try the Action again later.

DataDoe checks the boosts again in Amazon's response. If the response does not include the campaign's bid settings, DataDoe reads the campaign again. Two errors tell you that Amazon applied all or part of the change, but the campaign does not have the boosts it should:

- `CAMPAIGN_AUDIENCE_BOOSTS_LOST` means that a boost the campaign had before the update is gone
- `CAMPAIGN_AUDIENCE_BOOSTS_NOT_SAVED` means that a boost you sent is missing or has a different percentage, and DataDoe checks this on add and update for items with more than one boost

Each error lists the boosts, so you can set them in the Amazon Ads console. After `CAMPAIGN_AUDIENCE_BOOSTS_NOT_SAVED` on `AMAZON_ADS_CAMPAIGNS_ADD`, do not add the campaign again, because Amazon created it. The error has the campaign ID. If DataDoe cannot read the campaign again, the item keeps the result that Amazon returned. When an Action has several errors, the summary lists these errors first.

This update changes a placement, keeps one boost, and adds another:

```json
{
    "type": "AMAZON_ADS_CAMPAIGNS_UPDATE",
    "sellerOrVendorId": "11111111-1111-4111-8111-111111111111",
    "details": {
        "campaigns": [
            {
                "campaignId": "123456789012345",
                "placementBidAdjustments": [{ "placement": "TOP_OF_SEARCH", "percentage": 50 }],
                "audienceBidAdjustments": [
                    { "audienceId": "current-audience-id", "percentage": 35 },
                    { "audienceId": "new-audience-id", "percentage": 20 }
                ]
            }
        ]
    }
}
```

#### Guide: Sponsored Products ROAS targets

Use `roasTarget` on `AMAZON_ADS_CAMPAIGNS_UPDATE` to set the return on ad spend target for a Sponsored Products campaign. The value is a ratio, so `2.2` stays `2.2`. Do not put this target in `kpi` or `kpiValue`.

Leave `roasTarget` out to keep the current target. DataDoe rejects null, zero, negative, and non-numeric values. You cannot clear a target.

Send `bidStrategy: "RULE_BASED"` with the target, or leave `bidStrategy` out when the campaign already uses rule-based bidding. DataDoe rejects a target sent with a different bid strategy. `roasTarget` applies to Sponsored Products only. `adProduct` is optional. DataDoe rejects a target when `adProduct` names another ad product or when the campaign is not a Sponsored Products campaign.

If Amazon reports that the campaign is not eligible, the Action returns Amazon's reason and leaves the bid strategy unchanged. `dryRun: true` does not call Amazon.

When the Action writes a ROAS target, `amazonRuleResponse` contains the update response from Amazon. If the campaign is removed from a shared rule first, `amazonSharedRuleResponse` contains the response for that change. To check the saved target, run `AMAZON_ADS_CAMPAIGNS_FIND` separately.

`AMAZON_ADS_CAMPAIGNS_FIND` adds `ruleBasedBidding` to Sponsored Products campaigns that use rule-based bidding. The object has `roasTarget`, `campaignOptimizationId`, `ruleState`, and `ruleStatus`. `ruleBasedBidding: null` means Amazon has no optimization rule for that campaign. If the lookup fails, the campaign leaves out `ruleBasedBidding` and includes `ruleBasedBiddingLookup` with `status: "FAILED"`. The observed return on ad spend in performance metrics is not this target.

When a rule-based Sponsored Products campaign has no optimization rule, `AMAZON_ADS_CAMPAIGNS_FIND` returns `ruleBasedBidding: null` and no custom target. Scheduled bid increases use `AMAZON_ADS_SP_BID_RULES`.

```json
{
    "type": "AMAZON_ADS_CAMPAIGNS_UPDATE",
    "sellerOrVendorId": "11111111-1111-4111-8111-111111111111",
    "details": {
        "campaigns": [
            {
                "campaignId": "123456789012345",
                "adProduct": "SPONSORED_PRODUCTS",
                "bidStrategy": "RULE_BASED",
                "roasTarget": 2.2
            }
        ]
    }
}
```

#### Guide: Negative targeting

Negatives use `AMAZON_ADS_TARGETS_ADD` with `negative: true`. Ad-group level uses `adGroupId`. Campaign level uses `campaignId`. Do not send a bid on negatives.

Negative keyword:

```json
{
    "adProduct": "SPONSORED_PRODUCTS",
    "state": "ENABLED",
    "negative": true,
    "targetType": "KEYWORD",
    "adGroupId": "217994746792262",
    "targetDetails": {
        "keywordTarget": {
            "keyword": "cheap",
            "matchType": "EXACT"
        }
    }
}
```

Negative ASIN:

```json
{
    "adProduct": "SPONSORED_PRODUCTS",
    "state": "ENABLED",
    "negative": true,
    "targetType": "PRODUCT",
    "adGroupId": "217994746792262",
    "targetDetails": {
        "productTarget": {
            "matchType": "PRODUCT_EXACT",
            "productIdType": "ASIN",
            "product": { "productId": "B0895LY6F1" }
        }
    }
}
```

Sponsored Products v3 expression types map to DataDoe as follows:

| Amazon SP v3 expression                        | DataDoe `targetType` | DataDoe `targetDetails`                                                                                          |
| ---------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `ASIN_SAME_AS`                                 | `PRODUCT`            | `productTarget.matchType: PRODUCT_EXACT`                                                                         |
| `ASIN_EXPANDED_FROM`                           | `PRODUCT`            | `productTarget.matchType: PRODUCT_SIMILAR`                                                                       |
| `ASIN_BRAND_SAME_AS` / `ASIN_CATEGORY_SAME_AS` | `PRODUCT_CATEGORY`   | `productCategoryTarget.productCategoryRefinement.productCategoryRefinement.productBrandId` / `productCategoryId` |

Amazon's public Sponsored Products v3 `expression` format is not the DataDoe contract; DataDoe follows Amazon Ads API v1.

### Budget and bid rules

#### `AMAZON_ADS_SP_BUDGET_RULES_ADD`: Create SP budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Create Sponsored Products budget rules
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SP_BUDGET_RULES_UPDATE`: Update SP budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Update Sponsored Products budget rules
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SP_BUDGET_RULES_ASSOCIATE`: Attach SP budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Associate Sponsored Products budget rules with campaigns
- Result: Outcome for each rule and Campaign.

#### `AMAZON_ADS_SP_BUDGET_RULES_REMOVE`: Detach SP budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Remove Sponsored Products budget rules from campaigns
- Result: Outcome for each rule and Campaign.

#### `AMAZON_ADS_SB_BUDGET_RULES_ADD`: Create SB budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Create Sponsored Brands budget rules
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SB_BUDGET_RULES_UPDATE`: Update SB budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Update Sponsored Brands budget rules
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SB_BUDGET_RULES_ASSOCIATE`: Attach SB budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Associate Sponsored Brands budget rules with campaigns
- Result: Outcome for each rule and Campaign.

#### `AMAZON_ADS_SB_BUDGET_RULES_REMOVE`: Detach SB budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Remove Sponsored Brands budget rules from campaigns
- Result: Outcome for each rule and Campaign.

#### `AMAZON_ADS_SD_BUDGET_RULES_ADD`: Create SD budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Create Sponsored Display budget rules
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SD_BUDGET_RULES_UPDATE`: Update SD budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Update Sponsored Display budget rules
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SD_BUDGET_RULES_ASSOCIATE`: Attach SD budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Associate Sponsored Display budget rules with campaigns
- Result: Outcome for each rule and Campaign.

#### `AMAZON_ADS_SD_BUDGET_RULES_REMOVE`: Detach SD budget rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Remove Sponsored Display budget rules from campaigns
- Result: Outcome for each rule and Campaign.

#### `AMAZON_ADS_SP_ACCOUNT_DAILY_BUDGET_FIND`: Read SP account daily budget

- Access: Read
- Accounts: Sellers only
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read the Sponsored Products account daily budget
- Result: Profile id, country, currency and the daily budget Amazon returned.

#### `AMAZON_ADS_SP_ACCOUNT_DAILY_BUDGET_UPDATE`: Set SP account daily budget

- Access: Write
- Accounts: Sellers only
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Set the Sponsored Products account daily budget
- Result: Previous daily budget, profile currency, and the update response from Amazon.

#### `AMAZON_ADS_DAILY_BUDGET_INCREASE_SETTING_FIND`: Read daily budget increase setting

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read the average daily budget increase setting
- Result: The boolean Amazon stores for this profile.

#### `AMAZON_ADS_DAILY_BUDGET_INCREASE_SETTING_UPDATE`: Set daily budget increase setting

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Update the average daily budget increase setting
- Result: Previous setting and the update response from Amazon.

#### `AMAZON_ADS_BILLING_STATUSES_FIND`: Read Ads billing statuses

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read Ads billing status
- Result: Amazon success and error arrays, including billingStatusCode and message.

#### `AMAZON_ADS_BILLING_NOTIFICATIONS_FIND`: Read Ads billing notifications

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read Ads billing notifications
- Result: Amazon success and error arrays. Alerts include severity, impact, title and description.

#### `AMAZON_ADS_PROFILE_FIND`: Read Ads profile

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read the connected Ads profile
- Result: Profile id, country, currency, time zone, daily budget and account info, as Amazon sent them.

#### `AMAZON_ADS_SP_BUDGET_RULES_FIND`: Find SP budget rules

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Sponsored Products budget rules
- Result: Budget rules, or campaigns on a rule, as Amazon returned them.

#### `AMAZON_ADS_SB_BUDGET_RULES_FIND`: Find SB budget rules

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Sponsored Brands budget rules
- Result: Budget rules, or campaigns on a rule, as Amazon returned them.

#### `AMAZON_ADS_SD_BUDGET_RULES_FIND`: Find SD budget rules

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Sponsored Display budget rules
- Result: Budget rules, or campaigns on a rule, as Amazon returned them.

#### `AMAZON_ADS_CAMPAIGN_BUDGET_USAGE_FIND`: Read campaign budget usage

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read campaign budget usage
- Result: Budget, usage percent and update time for each campaign.

#### `AMAZON_ADS_PORTFOLIO_BUDGET_USAGE_FIND`: Read portfolio budget usage

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read portfolio budget usage
- Result: Budget, usage percent and update time for each portfolio.

#### `AMAZON_ADS_CAMPAIGN_BUDGET_RECOMMENDATIONS_FIND`: Read campaign budget recommendations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read campaign budget recommendations
- Result: Suggested budget and missed opportunities for each campaign.

#### `AMAZON_ADS_BUDGET_RULE_RECOMMENDATIONS_FIND`: Read budget rule recommendations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read budget rule recommendations
- Result: Recommended events for each campaign.

#### `AMAZON_ADS_SP_NEW_CAMPAIGN_BUDGET_RECOMMENDATION_FIND`: Read new SP campaign budget

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read a starting budget for a new Sponsored Products campaign
- Result: Recommended daily budget, benchmark and special events.

#### `AMAZON_ADS_SP_BID_RULES_ADD`: Create SP bid rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Create Sponsored Products scheduled bid increases. Useful for dayparting.
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SP_BID_RULES_UPDATE`: Update SP bid rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Update Sponsored Products scheduled bid increases. Useful for dayparting.
- Result: Rule IDs and the outcome for each rule.

#### `AMAZON_ADS_SP_BID_RULES_FIND`: Find SP bid rules

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Find Sponsored Products scheduled bid increases. Useful for dayparting.
- Result: Matching rules and a pagination token.

#### `AMAZON_ADS_SP_BID_RULES_ASSOCIATE`: Attach SP bid rules

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 10 (MCP)
- Description: Associate Sponsored Products scheduled bid increases with campaigns. Useful for dayparting.
- Result: Outcome for each rule and Campaign.

#### Guide: Manage budget rules

Budget rule Actions use separate types for Sponsored Products (`SP`), Sponsored Brands (`SB`), and Sponsored Display (`SD`). A `SCHEDULE` rule increases a Campaign's daily budget during a date range or an Amazon event. A `PERFORMANCE` rule increases it when the Campaign meets a metric threshold. Create a rule, then associate its returned `ruleId` with one or more Campaigns of the same ad product.

DataDoe stores existing budget rules, including rules created in the Amazon Ads console, in `amazon_ads_budget_rules`. Campaign attachments for Sponsored Products, Sponsored Brands, and Sponsored Display are in `amazon_ads_budget_rule_campaigns`. On the daily campaign and placement tables, join `ad_campaign_applicable_budget_rule_id` to `budget_rule_id`. `ad_campaign_applicable_budget_rule_name` matches `budget_rule_name`.

Send rule definitions in `details.budgetRules` when creating rules. To update a rule, send its `ruleId` and either `ruleState`, `ruleDetails`, or both. Include only the fields you want to change in `ruleDetails`. Use `ruleState: "PAUSED"` to stop a rule from being evaluated, or `"ACTIVE"` to enable it again.

Each rule definition needs `name`, `ruleType`, `budgetIncreaseBy`, and `duration`. Use `budgetIncreaseBy.type: "PERCENT"` with a positive `value`. Provide exactly one of `duration.dateRangeTypeRuleDuration` and `duration.eventTypeRuleDuration`. Dates use `YYYYMMDD`; the end date is inclusive and must be on or after the start date. An event duration uses an Amazon `eventId`. Unknown fields and read-only fields are rejected.

Optional `recurrence.type` is `DAILY` or `WEEKLY` for Sponsored Products, Sponsored Brands and Sponsored Display. A weekly schedule needs `daysOfWeek`, such as `["SATURDAY", "SUNDAY"]`. A daily schedule does not accept `daysOfWeek`. To pause or resume a rule and leave its schedule unchanged, send `ruleId` and `ruleState` only. An optional `intraDaySchedule` contains one time window with `startTime` and `endTime` in `HH:mm:ss` format; the end time must be later than the start time.

Performance rules also need `performanceMeasureCondition` with `metricName`, `comparisonOperator`, and `threshold`. Sponsored Products and Sponsored Display accept `ACOS`, `CTR`, `CVR`, and `ROAS`; Sponsored Brands accepts `IS`, `NTB`, and `ROAS`. Schedule rules omit `performanceMeasureCondition`.

For example, create a Sponsored Products schedule rule through `POST /api/v1/actions`:

```json
{
    "type": "AMAZON_ADS_SP_BUDGET_RULES_ADD",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "budgetRules": [
            {
                "name": "Holiday budget increase",
                "ruleType": "SCHEDULE",
                "budgetIncreaseBy": { "type": "PERCENT", "value": 20 },
                "duration": {
                    "dateRangeTypeRuleDuration": {
                        "startDate": "20261201",
                        "endDate": "20261231"
                    }
                },
                "recurrence": { "type": "DAILY" }
            }
        ]
    }
}
```

After creating the rule in live mode, associate the returned ID using `AMAZON_ADS_SP_BUDGET_RULES_ASSOCIATE` and these details:

```json
{
    "associations": [
        {
            "campaignId": "123456789012345",
            "budgetRuleIds": ["your-budget-rule-id"]
        }
    ]
}
```

To pause the rule, use the matching `BUDGET_RULES_UPDATE` Action with these details:

```json
{
    "budgetRules": [{ "ruleId": "your-budget-rule-id", "ruleState": "PAUSED" }]
}
```

Association limits count the total rule IDs across all Campaigns in the Action: 25 through the API or 10 through MCP. A batch may have both successful and failed items; inspect the outcome for each item in the Action result.

Use `AMAZON_ADS_SP_BUDGET_RULES_REMOVE`, `AMAZON_ADS_SB_BUDGET_RULES_REMOVE`, or `AMAZON_ADS_SD_BUDGET_RULES_REMOVE` to remove a rule from a Campaign. This removes that association and keeps the rule available for other Campaigns. For example, send these details:

```json
{
    "removals": [
        {
            "campaignId": "123456789012345",
            "budgetRuleId": "your-budget-rule-id"
        }
    ]
}
```

DataDoe spaces requests to each budget rule endpoint at one request per second for each Ads profile. Amazon applies dynamic limits. For a throttled request, DataDoe honors Amazon's `Retry-After` header when present and retries up to twice within the 30-second request deadline. If the request still fails, the Action result message includes Amazon's message for each failed item.

#### Guide: Audit budget rule executions

Amazon retired the `budgetRules/budgetHistory` endpoints for all three ad products on 31 August 2023 and lists no replacement in its [API deprecations notice](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations). Budget rule execution history is unavailable through Actions. The Action history records DataDoe requests to create, update, associate, or remove rules from Campaigns; it does not record Amazon's daily rule evaluations.

#### Guide: Manage scheduled bid increases

Sponsored Products scheduled bid rules increase bids during a clock-time window. Dayparting means raising bids during set hours, and these Actions are useful for that. Amazon applies the schedule. DataDoe does not send a bid update each time the window starts or ends.

Create a rule with `AMAZON_ADS_SP_BID_RULES_ADD`, then attach the returned optimization rule ID with `AMAZON_ADS_SP_BID_RULES_ASSOCIATE`. Creating a rule does not attach it to a Campaign. These Actions are separate from budget rules and from Sponsored Products ROAS optimization rules.

Each created rule needs `ruleName`, `bidIncreasePercent`, `duration`, and `recurrence`. `bidIncreasePercent` is a whole number from 1 to 100. DataDoe sends Amazon an increase of that percentage. Optional `status` is `ENABLED` or `PAUSED`. When `status` is omitted, DataDoe sends `ENABLED`.

`recurrence.type` is `DAILY` or `WEEKLY`. A weekly schedule needs `daysOfWeek`. A daily schedule does not accept `daysOfWeek`. Optional `timesOfDay` is one window. `startTime` and `endTime` are hours in `HH:00` in the Amazon Ads profile timezone. `endTime` may be `24:00` and must be later than `startTime`. `duration.startTime` and optional `duration.endTime` are absolute ISO-8601 timestamps with a timezone, such as `2026-12-01T00:00:00Z`. When you change a schedule, send `duration` and `recurrence` together. An update loads the current rule and sends Amazon the complete rule, including the name, percentage, and schedule you did not change.

There is no Action to unlink a rule from one Campaign or to delete a rule. Pause or resume a rule with `AMAZON_ADS_SP_BID_RULES_UPDATE` and `status`. Pausing stops that rule for every Campaign that uses it. It does not remove the association.

Search with `AMAZON_ADS_SP_BID_RULES_FIND`. Send either `optimizationRuleIds` or one `campaignId`, not both. A Campaign search returns only scheduled bid rules for that Campaign. There is no search that lists every rule. `pageSize` is from 1 to 100, and DataDoe sends it to Amazon as `maxResults`. When the result includes `nextToken`, send it again with the same filters.

For example, increase bids by 20 percent on Saturday and Sunday from 17:00 to 21:00 through `POST /api/v1/actions`:

```json
{
    "type": "AMAZON_ADS_SP_BID_RULES_ADD",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "bidRules": [
            {
                "ruleName": "Weekend evening increase",
                "bidIncreasePercent": 20,
                "duration": {
                    "startTime": "2026-12-01T00:00:00Z",
                    "endTime": "2026-12-31T23:59:59Z"
                },
                "recurrence": {
                    "type": "WEEKLY",
                    "daysOfWeek": ["SATURDAY", "SUNDAY"],
                    "timesOfDay": [{ "startTime": "17:00", "endTime": "21:00" }]
                }
            }
        ]
    }
}
```

After creating the rule in live mode, associate the returned ID:

```json
{
    "associations": [
        {
            "campaignId": "123456789012345",
            "optimizationRuleIds": ["your-optimization-rule-id"]
        }
    ]
}
```

To pause the rule for every associated Campaign:

```json
{
    "bidRules": [{ "optimizationRuleId": "your-optimization-rule-id", "status": "PAUSED" }]
}
```

Create and update batches allow 25 rules through the API or 10 through MCP. Association limits count the campaign-rule pairs in the Action. A batch may contain both successful and failed items. Amazon can reject a rule when the profile or Campaign is not eligible; the Action result includes Amazon's message. DataDoe spaces scheduled bid rule requests at one request per second for each Ads profile, separately from budget rule requests.

#### Guide: Read and manage account budgets

These Actions read the current budget from Amazon. DataDoe keeps each Action result. When you use them through an AI client, DataDoe also records the tool call and its response.

Warehouse tables are a separate copy, and they can be older than a live read:

- `amazon_ads_budget_rules` and `amazon_ads_budget_rule_campaigns` refresh about every three hours
- `amazon_ads_ams_budget_usage` stores Amazon Marketing Stream events for campaign and portfolio budget consumption, and it is not a copy of every live usage read
- `amazon_ads_ams_sp_budget_recommendations` stores Sponsored Products budget recommendation events, while Sponsored Brands and Sponsored Display recommendations from the live Action are not in that table

`AMAZON_ADS_SP_ACCOUNT_DAILY_BUDGET_FIND` and `AMAZON_ADS_SP_ACCOUNT_DAILY_BUDGET_UPDATE` are for seller profiles. Vendor profiles do not have an account daily budget. The read returns the number Amazon sent. A very large value, often 999999999, usually means there is no account cap. DataDoe does not turn that number into an on or off switch. The update sends `dailyBudget` only. The profile id comes from the connection. The update returns the previous budget and the update response from Amazon in `amazonResponse`. An acknowledgement can appear before the new amount is visible. Run FIND separately to check the current amount. JPY amounts must be whole numbers. Other currencies use at most two decimal places. The maximum you can send is 999999999.

`AMAZON_ADS_DAILY_BUDGET_INCREASE_SETTING_FIND` and `AMAZON_ADS_DAILY_BUDGET_INCREASE_SETTING_UPDATE` read and set `isOptedOutForAverageDailyBudgetIncrease` for the connected seller or vendor profile. The setting applies to Sponsored Products, Sponsored Brands and Sponsored Display. Amazon describes the two average daily budget increase levels as 25% and 100%. FIND returns the stored boolean. UPDATE returns the previous setting and the update response from Amazon in `amazonResponse`.

Budget rule FIND Actions take one search: `budgetRuleIds`, `campaignId`, `budgetRuleId` with `associatedCampaigns: true`, or neither for one page of rules. `pageSize` is 1 to 30 and defaults to 30 on paged searches. An unknown rule id is an error for that id only. An empty list of rules for a campaign does not prove the campaign exists.

`AMAZON_ADS_CAMPAIGN_BUDGET_USAGE_FIND` and `AMAZON_ADS_PORTFOLIO_BUDGET_USAGE_FIND` return `budgetUsagePercent` as a percent. 0.98 means 0.98%. Values can be far above 100. `budget` can be a placeholder. `usageUpdatedTimestamp` can be old. Unknown ids are errors for those ids only.

`AMAZON_ADS_CAMPAIGN_BUDGET_RECOMMENDATIONS_FIND` uses one result shape for Sponsored Products, Sponsored Brands and Sponsored Display. `percentTimeInBudget` is a fraction from 0 to 1. Dates are YYYY-MM-DD. A missing recommendation is an error for that campaign. Sponsored Display often has no recommendation.

`AMAZON_ADS_BUDGET_RULE_RECOMMENDATIONS_FIND` is for Sponsored Products or Sponsored Brands. Amazon accepts one campaign per call. An empty list does not prove the campaign exists. `eventId` can be sent as `eventTypeRuleDuration.eventId` when you create a budget rule.

`AMAZON_ADS_SP_NEW_CAMPAIGN_BUDGET_RECOMMENDATION_FIND` recommends a starting daily budget for a Sponsored Products campaign that does not exist yet. Each targeting expression needs a bid. A `dailyBudget` of -1 from Amazon means not enough data and is returned as null. Send dates as YYYY-MM-DD.

Each of these FIND Actions counts as one item.

Read the seller account daily budget through `POST /api/v1/actions`:

```json
{
    "type": "AMAZON_ADS_SP_ACCOUNT_DAILY_BUDGET_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {}
}
```

Set that budget. The profile id comes from the connection:

```json
{
    "type": "AMAZON_ADS_SP_ACCOUNT_DAILY_BUDGET_UPDATE",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": { "dailyBudget": 50 }
}
```

Look up one Sponsored Products budget rule, including a rule id that is not only digits:

```json
{
    "type": "AMAZON_ADS_SP_BUDGET_RULES_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": { "budgetRuleIds": ["rule-1"] }
}
```

Read campaign budget usage. `budgetUsagePercent` stays the percent Amazon sent:

```json
{
    "type": "AMAZON_ADS_CAMPAIGN_BUDGET_USAGE_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "adProduct": "SPONSORED_PRODUCTS",
        "campaignIds": ["123456789012345"]
    }
}
```

Ask for a starting budget for a new Sponsored Products campaign. Every targeting expression needs a bid:

```json
{
    "type": "AMAZON_ADS_SP_NEW_CAMPAIGN_BUDGET_RECOMMENDATION_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "targetingType": "manual",
        "bidding": { "strategy": "MANUAL" },
        "adGroups": [
            {
                "asins": ["B012345678"],
                "targetingExpressions": [
                    { "type": "KEYWORD_EXACT_MATCH", "value": "water bottle", "bid": 0.75 }
                ]
            }
        ]
    }
}
```

#### Guide: Read Ads billing status

**Eligibility: seller and vendor advertising profiles. Read only.** These Actions use the profile stored on the connection. You cannot send a different profile id.

`AMAZON_ADS_BILLING_STATUSES_FIND` reads billing status for that advertiser and marketplace. Amazon returns `billingStatusCode` and `message` in `success` and `error` arrays. DataDoe returns those arrays as Amazon sent them.

`AMAZON_ADS_BILLING_NOTIFICATIONS_FIND` reads active billing alerts for the same advertiser. An alert includes `notificationName`, `severity`, `impact`, `title` and `description`. An `impact` of `CAMPAIGNS_SUSPENDED` means Amazon has suspended the campaigns. DataDoe keeps other fields Amazon sends, including `notificationParameters`.

Both billing Actions take an optional `locale`, such as `en_GB` or `ja_JP`.

`AMAZON_ADS_PROFILE_FIND` reads the connected profile. The result includes the profile id, country, currency, time zone, daily budget and account info: type, id, name and whether the payment method is valid. A very large `dailyBudget`, including 999999999, is the number Amazon stores. It does not show that billing is healthy, and it does not show that an account cap is off.

If Amazon does not return this profile, the Action fails with `ADS_NO_PROFILE_FOUND`. If Amazon returns HTTP 401 or 403, reconnect Amazon Ads and run the Action again. If Amazon puts this advertiser in the `error` array, the Action fails. The result keeps `status`, `code` and `message`, and the same `success` and `error` arrays as a completed read. The failed item includes the advertiser and marketplace Amazon returned. An empty alert list for a successful advertiser is a completed read. A demo dry run uses this same `success` and `error` layout.

```json
{
    "type": "AMAZON_ADS_BILLING_STATUSES_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": { "locale": "en_US" }
}
```

### Recommendations and insights

#### `AMAZON_ADS_SP_BID_RECOMMENDATIONS_FIND`: Find SP bid recommendations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 20 (MCP)
- Description: Find Sponsored Products bid recommendations for existing or new ad groups
- Result: Bid recommendations per targeting.

#### `AMAZON_ADS_SP_TARGET_RECOMMENDATIONS_FIND`: Find SP target recommendations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 20 (MCP)
- Description: Find Sponsored Products keyword recommendations for an ad group or ASINs
- Result: Ranked keyword target recommendations.

#### `AMAZON_ADS_PROGRAM_ELIGIBILITY_FIND`: Check advertising eligibility

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Check which ad programs the Ads profile and, optionally, books can use
- Result: Eligibility and reasons per program.

#### `AMAZON_ADS_SB_HEADLINE_RECOMMENDATIONS_FIND`: Find SB headline recommendations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 50 (API) / 20 (MCP)
- Description: Find Sponsored Brands headline suggestions for products
- Result: Suggested headlines per item.

#### `AMAZON_ADS_SB_INSIGHTS_FIND`: Find SB keyword insights

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Find keyword insights for planned Sponsored Brands ad groups
- Result: Impression share, rank and alerts.

#### `AMAZON_ADS_PRODUCT_RECOMMENDATIONS_FIND`: Find product recommendations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read Amazon product readiness or product segment recommendations for this Ads account. Product readiness accepts Sponsored Products or Sponsored Display, one program per request. Product segment accepts Sponsored Products only. Send recommendationType and adProduct. language is optional and must be one locale, such as en-US. maxResults is from 1 to 300. DataDoe sends one request and does not read a later page. The result lists each recommendation and its ASINs. It does not create a campaign. Example readiness request: {"recommendationType":"PRODUCT_READINESS","adProduct":"SPONSORED_PRODUCTS"}. Example Display readiness request: {"recommendationType":"PRODUCT_READINESS","adProduct":"SPONSORED_DISPLAY"}. Example segment request: {"recommendationType":"PRODUCT_SEGMENT","adProduct":"SPONSORED_PRODUCTS"}. Sponsored Display is not valid for product segments.
- Result: Each recommendation, its ASINs, insight text, and whether Amazon may have more results than this page.

#### Guide: Bids before launching a campaign

**Eligibility: Sponsored Products advertisers (sellers and vendors). Requires Ads permission `advertiser_campaign_edit` or `advertiser_campaign_view`. Source: [Sponsored Products API reference](https://advertising.amazon.com/API/docs/en-us/sponsored-products/3-0/openapi/prod).** `POST /sp/targets/bid/recommendations` is available in marketplaces where Sponsored Products is available. Amazon returns HTTP 422 for an unsupported marketplace or an ineligible product. DataDoe reports that error on the item and does not invent a bid.

`AMAZON_ADS_SP_BID_RECOMMENDATIONS_FIND` accepts two item modes in `details.bidRecommendations`. An existing ad group sends `adGroupId` and `targetings`. A new ad group sends `asins`, `targetings`, and `bidding`, with no `adGroupId`. Supply exactly one mode. `bidding` is rejected on an existing ad group because that ad group uses its campaign's strategy.

`asins` is 1 to 50 unique uppercase 10-character ASINs. `targetings` reuses the existing expression list, including `KEYWORD_EXACT_MATCH`, `KEYWORD_PHRASE_MATCH`, and `KEYWORD_BROAD_MATCH`. Keyword expressions need a nonempty value. `bidding.strategy` is `LEGACY_FOR_SALES` (dynamic bids, down only), `AUTO_FOR_SALES` (dynamic bids, up and down), `MANUAL` (fixed bids), or `RULE_BASED`. Optional `bidding.adjustments` uses `PLACEMENT_TOP`, `PLACEMENT_REST_OF_SEARCH`, and `PLACEMENT_PRODUCT_PAGE`, at most one of each, with an integer `percentage` from 0 to 900.

```json
{
    "type": "AMAZON_ADS_SP_BID_RECOMMENDATIONS_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "bidRecommendations": [
            {
                "asins": ["B012345678"],
                "targetings": [
                    { "type": "KEYWORD_EXACT_MATCH", "value": "stainless steel bottle" },
                    { "type": "KEYWORD_PHRASE_MATCH", "value": "water bottle" }
                ],
                "bidding": { "strategy": "AUTO_FOR_SALES" }
            }
        ]
    }
}
```

The ASIN above is illustrative. Use an eligible product from an authorized Ads account. A multi-ASIN item is one recommendation group. Results and errors keep the original index and the input ASINs. DataDoe does not add campaign or ad group ids for this mode. Suggested bids can differ from the Ads console because strategy, placement settings, timing, and product eligibility all affect them.

`AMAZON_ADS_SP_TARGET_RECOMMENDATIONS_FIND` ASIN items accept optional `biddingStrategy` with the same four values. Omit it to keep Amazon's default, `LEGACY_FOR_SALES`. Ad group items reject `biddingStrategy`. An explicit strategy is sent only on keyword recommendation version 5. That version is available in US, CA, BR, MX, UK, DE, FR, ES, IN, IT, NL, AE, SA, TR, EG, BE, SE, PL, JP, AU, and SG. Elsewhere the item fails with an unsupported-version error. DataDoe does not drop the strategy and retry an older version.

Currency units are not the same on every response. On keyword recommendation version 5, `bidInfo[].bid` is in minor currency units, such as cents. The spec does not state a unit for keyword `bidInfo[].suggestedBid` or for bid-recommendation `suggestedBid`. DataDoe returns Amazon's numbers unchanged and does not convert them. Compare a live response with the console before treating those fields as cents.

### Audiences

#### `AMAZON_ADS_AMC_AUDIENCES_ADD`: Create AMC audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Create rule-based AMC audiences for Sponsored Ads from SQL
- Result: audienceExecutionId and status for each audience.

#### `AMAZON_ADS_AMC_LOOKALIKE_AUDIENCES_ADD`: Create AMC lookalike audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Create AMC lookalike audiences for Sponsored Ads from a seed query
- Result: audienceExecutionId and status for each audience.

#### `AMAZON_ADS_AMC_AUDIENCES_UPDATE`: Update AMC audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Update FAILED AMC audiences, for example to fix their SQL
- Result: Outcome for each audience.

#### `AMAZON_ADS_AMC_AUDIENCES_REMOVE`: Delete AMC audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Delete AMC audiences
- Result: Outcome for each audience.

#### `AMAZON_ADS_AMC_AUDIENCES_FIND`: Find AMC audiences

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 25 (API) / 25 (MCP)
- Description: Find AMC audiences with their status and size
- Result: Audiences and a pagination token.

#### `AMAZON_ADS_TARGETABLE_AUDIENCES_FIND`: Find AMC audiences in Sponsored Ads

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find the Sponsored Ads audience ID of AMC audiences
- Result: Audience IDs, names, and a pagination token.

#### `AMAZON_ADS_AUDIENCE_CATEGORIES_FIND`: Find Ads audience categories

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find root audience categories, or the direct children of one category path, for one ad product
- Result: Category path, name, audience count, and a pagination token.

#### `AMAZON_ADS_AUDIENCES_FIND`: Find Ads audiences

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 100 (API) / 100 (MCP)
- Description: Search audiences for one ad product, or read up to 100 audiences by id, including a new audience
- Result: Audience metadata, status, targetability, and indexed errors for exact reads.

#### `AMAZON_ADS_AUDIENCES_ADD`: Create Ads audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Create query, lookalike, dataset, behavioral, combined, or event audiences. Confirm ACTIVE and targetable before campaign use
- Result: New audienceId for each item, plus indexed errors.

#### `AMAZON_ADS_AUDIENCES_UPDATE`: Update Ads audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 100 (API) / 100 (MCP)
- Description: Update a name, description, query, time window, or parameter list where Amazon allows it. Omitted fields stay as they are
- Result: Outcome for each audience id.

#### `AMAZON_ADS_AUDIENCES_REMOVE`: Delete Ads audiences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 100 (API) / 100 (MCP)
- Description: Read audiences, report missing and non-deletable ids, and delete only the deletable ids. A dry run reads audiences and does not delete them
- Result: Eligible, missing, and non-deletable ids. Live deletion is permanent.

#### Guide: Create AMC audiences for Sponsored Ads

AMC audiences are groups of shoppers that you select with SQL in [Amazon Marketing Cloud](https://www.datadoe.com/hub/docs/datadoe-features/amc), for example shoppers who added a product to the cart but did not buy it. You can use them in Sponsored Products and Sponsored Brands to increase bids for these shoppers, and in Sponsored Display to target them. DSP audiences are not supported. An AMC audience uses `audienceExecutionId`. Amazon Ads API v1 audiences use `audienceId`. Those Actions are in [Find and manage Amazon Ads audiences](https://www.datadoe.com/hub/actions#find-amazon-ads-audiences).

AMC audience Actions run in the AMC instance of the Seller or Vendor, so [enable AMC](https://www.datadoe.com/hub/docs/datadoe-features/amc) for it first. Without AMC, the Actions return HTTP 412 with a message that explains what is missing.

- `AMAZON_ADS_AMC_AUDIENCES_ADD` creates a rule-based audience from SQL. The final `SELECT` must return only `user_id`, and the tables must be AMC audience tables, whose names end in `_for_audiences` (for example `conversions_for_audiences` or `sponsored_ads_traffic_for_audiences`). Amazon fails an audience with fewer than 2,000 shoppers, so check the size first with an AMC query on the matching table without `_for_audiences`.
- `AMAZON_ADS_AMC_LOOKALIKE_AUDIENCES_ADD` creates a lookalike audience from a seed query of 500 to 500,000 shoppers. `lookalikeAudienceExpectedReach` sets how broad it is, from `MOST_SIMILAR` (about 0.5 to 1 million shoppers) to `MOST_BROAD` (about 3 to 10 million).
- `timeWindowStart` and `timeWindowEnd` are UTC date and times ending in `Z`. With `timeWindowRelative: true`, Amazon moves the window forward on each refresh.

Amazon builds an audience in the background, and DataDoe does not attach it to campaigns later on its own. Your AI agent or integration takes these steps:

1. Create the audience. The result includes its `audienceExecutionId`.
2. Check it with `AMAZON_ADS_AMC_AUDIENCES_FIND` every 15 to 30 minutes until `status` is `SUCCEEDED`. When it is `FAILED`, `statusReason` explains why. Fix the audience with `AMAZON_ADS_AMC_AUDIENCES_UPDATE`.
3. Amazon lists a `SUCCEEDED` audience in Sponsored Ads after about 24 to 48 hours. Get its Sponsored Ads `audienceId` with `AMAZON_ADS_TARGETABLE_AUDIENCES_FIND`, using the ad product and the audience name. When the audience is not listed yet, try again later.
4. Attach the `audienceId`: in Sponsored Products and Sponsored Brands with `audienceBidAdjustments` in `AMAZON_ADS_CAMPAIGNS_UPDATE`, or in Sponsored Display with an `AUDIENCE` target in `AMAZON_ADS_TARGETS_ADD` (`audienceTarget.audienceId.defaultValue`).

`AMAZON_ADS_AMC_AUDIENCES_UPDATE` works only for `FAILED` audiences. It can change the SQL and the time window; the name, description, and lookalike reach stay as they are. `AMAZON_ADS_AMC_AUDIENCES_REMOVE` deletes `FAILED` or `SUCCEEDED` audiences, and Amazon also removes them from Sponsored Ads.

For example, create an audience of shoppers who added a product to the cart but did not buy it after that (the query from Amazon's AMC instructional queries), through `POST /api/v1/actions`:

```json
{
    "type": "AMAZON_ADS_AMC_AUDIENCES_ADD",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "audiences": [
            {
                "audienceName": "Cart abandoners 30 days",
                "sql": "WITH purchase AS (SELECT user_id, MAX(event_dt_utc) AS purchase_dt_max FROM conversions_for_audiences WHERE event_subtype = 'order' GROUP BY 1), atc AS (SELECT user_id, MAX(event_dt_utc) AS atc_dt_max FROM conversions_for_audiences WHERE event_subtype = 'shoppingCart' GROUP BY 1) SELECT atc.user_id FROM atc LEFT JOIN purchase ON atc.user_id = purchase.user_id WHERE atc_dt_max > purchase_dt_max OR purchase_dt_max IS NULL",
                "timeWindowStart": "2026-09-20T00:00:00Z",
                "timeWindowEnd": "2026-10-19T00:00:00Z",
                "timeWindowRelative": true
            }
        ]
    }
}
```

When the audience is listed in Sponsored Ads, find its `audienceId` with `AMAZON_ADS_TARGETABLE_AUDIENCES_FIND`. Set `audienceCategory` to `AMAZON_BUILT` to list audiences built by Amazon. Omit `audienceCategory` to list AMC audiences:

```json
{
    "adProduct": "SPONSORED_PRODUCTS",
    "audienceName": "Cart abandoners 30 days"
}
```

Then increase bids for it by 30 percent in a Sponsored Products campaign with `AMAZON_ADS_CAMPAIGNS_UPDATE`:

```json
{
    "campaigns": [
        {
            "campaignId": "123456789012345",
            "adProduct": "SPONSORED_PRODUCTS",
            "audienceBidAdjustments": [{ "audienceId": "your-audience-id", "percentage": 30 }]
        }
    ]
}
```

One Action creates, updates, or deletes up to 10 audiences through the API and 5 through MCP. Creating or updating an audience costs 5 AI Tokens per audience (currently promotional 0). Finding and deleting audiences is free. See [Subscription and pricing](https://www.datadoe.com/hub/docs/basics/subscription-pricing).

#### Guide: Find and manage Amazon Ads audiences

Amazon Ads API v1 audiences are in beta. You can use them with Sponsored Ads and Amazon DSP. Each audience has an `audienceId`. An AMC audience uses a different id, `audienceExecutionId`. See [Create AMC audiences for Sponsored Ads](https://www.datadoe.com/hub/actions#create-amc-audiences-for-sponsored-ads).

A global advertiser must send one `countryCode` when it browses categories or searches audiences. Send DSP audiences and Sponsored Ads audiences in separate Actions. Each request uses one advertiser.

`AMAZON_ADS_AUDIENCE_CATEGORIES_FIND` lists categories for one ad product:

- omit `categoryPath` to list the root categories
- send one `categoryPath` to list its direct children

The result includes the path, the category name, the audience count, and `nextToken`.

`AMAZON_ADS_AUDIENCES_FIND` has two modes:

- `search` lists audiences for one ad product, and you can filter by name, category path, audience ids, status, whether the audience is targetable, and one country
- `exact` reads 1 to 100 audience ids, and Amazon returns each success and each error at the same index as the request

DataDoe stores a known status as `ACTIVE`, `DEACTIVATED`, `DELETED`, `DEPRECATED`, `FAILED`, `INVALID`, `PENDING`, or `PROCESSING`. Amazon may send `Active`. DataDoe keeps an unknown status as Amazon sent it.

Before you use a new audience in a campaign, read it with `exact` and wait until `status` is `ACTIVE` and `targetable` is true.

`AMAZON_ADS_AUDIENCES_ADD` creates up to 10 audiences. Each item has one configuration and one country. The result includes the new `audienceId` for each item.

- a query or lookalike audience can be used with Sponsored Ads and DSP
- a query needs `cleanRoomId`, either `sql` or `workflowId`, and both `timeWindowStart` and `timeWindowEnd`
- `cleanRoomId` must be the AMC instance connected to this Seller or Vendor
- set `reachLevel` on `lookalike.query` when you create a lookalike audience
- a dataset or combined audience needs a description
- a behavioral audience needs one ASIN rule and the lookback Amazon requires for that subtype
- a dataset, behavioral, combined, or event audience is for DSP only, so set `adProducts` to `AMAZON_DSP`
- a DSP event audience uses the same advertiser as the lookup. For an ad tag, copy `tagId` from `AMAZON_ADS_AD_TAGS_FIND` into `audienceConfiguration.event.adTagId`, and use the tag event name as `rules[].eventIdentifier.adTagEventName`. For a conversion definition, copy the definition id from `AMAZON_ADS_CONVERSION_DEFINITIONS_FIND` into `rules[].eventIdentifier.conversionDefinitionId`

`AMAZON_ADS_AUDIENCES_UPDATE` updates up to 100 audiences. A field you omit stays as it is. A parameter list you send replaces that list in full. You cannot send an empty list. The country, clean room, and lookalike reach stay as they were when you created the audience. A global advertiser cannot update audiences.

- name and description can change for product purchases, product views, product search, and product sims
- an event audience can change the description
- send `audienceId` and `description`, and omit `audienceConfiguration`, when you change an event description
- set the request `adProduct` to `AMAZON_DSP` to use the verified DSP advertiser
- leave the request `adProduct` out and DataDoe reads the audience items
- an item with `adProducts` set to only `AMAZON_DSP` uses the DSP advertiser
- any other `adProducts` list on the item uses the Sponsored Ads advertiser
- an item with no `adProducts` uses the DSP advertiser for a dataset, behavioral, combined, or event configuration
- an item with no `adProducts` uses the DSP advertiser when the configuration `adProducts` list is only `AMAZON_DSP`
- an update that sends only `audienceId` and `description` uses the Sponsored Ads advertiser
- a request `adProduct` that disagrees with an item is rejected
- DataDoe does not send the request `adProduct` to Amazon
- a query or lookalike audience can change the SQL, saved workflow, time window, and parameters

`AMAZON_ADS_AUDIENCES_REMOVE` reads up to 100 audiences first. It reports a missing id and an id Amazon does not allow you to delete. It deletes only an id Amazon marks as deletable. Deletion is permanent. It does not delete the query or the dataset. A dry run reads the audiences and does not delete them. A demo dry run returns an example in which every id is eligible.

Omit `adProduct` on an exact read or a delete to use the Sponsored Ads advertiser. Set `adProduct` to `AMAZON_DSP` to use the verified DSP advertiser on this Seller or Vendor. On an update, leave `adProduct` out and DataDoe reads the audience items. An item with `adProducts` set to only `AMAZON_DSP` uses the DSP advertiser. Any other `adProducts` list on the item uses the Sponsored Ads advertiser. An item with no `adProducts` uses the DSP advertiser for a dataset, behavioral, combined, or event configuration, or when that configuration's `adProducts` list is only `AMAZON_DSP`. An update that sends only `audienceId` and `description` uses the Sponsored Ads advertiser. A request `adProduct` that disagrees with an item is rejected. DataDoe does not send the update `adProduct` to Amazon.

A read needs `audiences_view` or `advertiser_campaign_view`. A change needs `audiences_edit` or `advertiser_campaign_edit`. These Actions use the standard Action rates. See [Subscription and pricing](https://www.datadoe.com/hub/docs/basics/subscription-pricing).

#### Guide: Audience prices

`AMAZON_LISTINGS_PRICING_UPDATE` sets the single-unit price for one audience on a Seller Central listing. Omit `audience`, or set it to `ALL`, to set the price every buyer pays.

Use `B2B` for Amazon Business buyers. Use an industry audience, such as `B2B_EDUCATION`, for business industry pricing (IVP). Amazon documents these audiences for the United States, and from 29 October 2026 also for Canada, the UK, Germany, France, Italy, Spain, and Japan. `ALL` works in every marketplace.

Industry audiences are available when the seller is enrolled in Amazon Business. Amazon calls this subscription SellingToBusinesses. The audiences a seller can use are on the product-type schema for that seller and marketplace. Load it with `AMAZON_LISTINGS_PRODUCT_TYPE_DEFINITION_FIND`. Send that product type on the price change. DataDoe checks the audience, price, and quantity discounts against that schema.

A price change merges the selected audience, currency, and marketplace. Other audiences stay as they are. Quantity discounts, price limits, and automated pricing rules stay as they are unless you send a new quantity-discount plan. If Seller Central has an automated pricing rule for that audience, Amazon applies the rule instead of the price you send.

`quantityDiscount` can apply to an omitted audience, `ALL`, `B2B`, or an industry audience when that seller, marketplace, and product type allow the plan. Send `productType` with a quantity discount. DataDoe checks the plan against the product-type schema and does not submit a plan the schema rejects.

In the United States store, a quantity plan on `ALL` or `B2B` applies to both business and consumer orders. DataDoe sends that plan once. It does not send a second price update to copy the tiers onto the other audience. In other stores, Amazon documents quantity plans for business offers.

`discountType` is `percent` or `fixed`. When `discountType` is `percent`, 5 means 5 percentage points off that offer's single-unit price. When `discountType` is `fixed`, `value` is the unit price buyers pay in the marketplace currency once the order reaches `lowerBound`. `lowerBound` is an integer from 1 to 999999. Omit `quantityDiscount` to leave the current tiers in place. A price with no audience and no quantity discount updates the `ALL` price only.

You can send more than one audience for the same SKU. DataDoe sends them in one price update. Do not repeat the same audience for a SKU.

Read current audience prices from `amazon_listings_audience_pricing`. One row is one connection, marketplace, SKU, and audience. `unit_price` is the single-unit price. `quantity_discount_tiers` lists those tiers. When `discount_type` is `percent`, `value` is the percent off the single-unit price. When `discount_type` is `fixed`, `value` is the unit price.

To check a price before you send it, run `dryRun`, then `AMAZON_LISTINGS_PRICING_UPDATE_VERIFY`, then `AMAZON_LISTINGS_PRICING_UPDATE`. When the change includes `productType`, `dryRun` checks the product-type schema. The verify Action asks Amazon to preview the price with replace, because validation preview does not accept merge. It does not change the price. The price update still merges that audience only.

### Events and conversions

Conversion definitions, mobile app registrations, the ad tag, and identity deletion for one advertiser.

#### `AMAZON_ADS_CONVERSION_DEFINITIONS_FIND`: Find conversion definitions

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read conversion definitions for one advertiser. You can filter by 1 to 100 definition ids. maxResults is 1 to 100. Pass nextToken from the previous page with the same filters. A read needs event_manager_view.
- Result: Definition id, name, type, counting method, ingestion method, event source, value, dataset, and timestamps, as Amazon supplied them, plus nextToken.

#### `AMAZON_ADS_CONVERSION_DEFINITIONS_ADD`: Add conversion definitions

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Create 1 to 10 conversion definitions. Each item needs a name, conversion type, counting method, ingestion method, and event source. Value, dataset name, and measurement type are optional. Amazon returns each success and each error at the input index. A change needs ads_data_manager_edit or event_manager_edit.
- Result: The created definition id for each successful input index, and the Amazon error for each failed index.

#### `AMAZON_ADS_CONVERSION_DEFINITIONS_UPDATE`: Update conversion definitions

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Update 1 to 10 conversion definitions. Send the definition id and at least one of name, conversion type, counting method, event source, or value. A field you omit stays as it is. Ingestion method, dataset name, and measurement type cannot change. A change needs ads_data_manager_edit or event_manager_edit.
- Result: The definition id for each successful input index, and the Amazon error for each failed index.

#### `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_FIND`: Find mobile app registrations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read mobile app registrations for one advertiser. You can filter by registration id, MMP, platform, bundle id, or the exact app name. maxResults is 1 to 100. Pass nextToken to read the next page. A read needs event_manager_view.
- Result: Registration id, name, bundle, platform, MMP, dataset, SKAN settings, and activity fields, plus nextToken.

#### `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_ADD`: Add mobile app registrations

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Register 1 to 10 mobile apps. Each item needs a bundle id, MMP, app name, and platform. Platform is IOS, ANDROID, FIRE_TV, or FIRE_TABLET. A change needs event_manager_edit.
- Result: The registration id for each successful input index, and the Amazon error for each failed index.

#### `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_UPDATE`: Update mobile app registrations

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Rename 1 to 10 mobile app registrations. Send the registration id and the new app name. Other fields cannot change. A change needs event_manager_edit.
- Result: The registration id for each successful input index, and the Amazon error for each failed index.

#### `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_REMOVE`: Remove mobile app registration

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Delete one mobile app registration. Send exactly one registration id. Deletion is permanent. A dry run checks the request and does not delete the registration. DataDoe does not retry a delete that Amazon may already have accepted. A change needs event_manager_edit.
- Result: The deleted registration id, or the Amazon error for that id.

#### `AMAZON_ADS_AD_TAGS_FIND`: Find ad tag

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read the ad tag for one advertiser. maxResults is 1. The tag code is data. DataDoe does not run it. Use the returned tagId as adTagId when you create a DSP event audience. A read needs event_manager_view or ads_data_manager_view.
- Result: tagId, tagCode, creationDateTime, and autoCreateStandardEventTemplates when Amazon sends it, plus nextToken.

#### `AMAZON_ADS_IDENTITY_DELETION_REQUESTS_ADD`: Add identity deletion requests

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: yes
- Max items: 500 (API) / 500 (MCP)
- Description: Submit 1 to 500 identity deletion requests, one user each. Set authorizeDeletion to true. Each request uses scope CONVERSIONS, one target, and 1 to 9 match keys with one value each. DataDoe formats EMAIL, PHONE, FIRST_NAME, LAST_NAME, CITY, STATE and POSTAL by Amazon rules, then SHA-256 hashes them. Start PHONE with + or 00 and the country code. ADDRESS accepts only a SHA-256 digest. DataDoe does not hash a digest again. MAID, MATCH_ID, RAMP_ID, REAL_ID, MERKLE_ID, KANTAR_ID, FIP and AREF_TOKEN are sent as entered. DataDoe does not return the keys or values. A receipt does not confirm erasure. This Action needs PII access and event_manager_edit.
- Result: identityDeletionRequestId, creationDateTime, and scope for each accepted request. Keys and values are not returned.

#### Guide: Events and conversions

These Actions read and change conversion definitions, mobile app registrations, the ad tag, and identity deletion for one advertiser. They are in beta.

Omit `adProduct` to use the Sponsored Ads advertiser. Set `adProduct` to `AMAZON_DSP` to use the verified DSP advertiser on this Seller or Vendor. Use the same advertiser when you look up an id and when you create a DSP event audience.

- `AMAZON_ADS_CONVERSION_DEFINITIONS_FIND` lists definitions. Filter by 1 to 100 ids. `maxResults` is 1 to 100. Pass `nextToken` to read the next page.
- `AMAZON_ADS_CONVERSION_DEFINITIONS_ADD` creates 1 to 10 definitions. Each item needs a name, conversion type, counting method, ingestion method, and event source.
- `AMAZON_ADS_CONVERSION_DEFINITIONS_UPDATE` changes 1 to 10 definitions. A field you omit stays as it is. You cannot change the ingestion method, dataset name, or measurement type.
- `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_FIND` lists app registrations. A name filter uses `EXACT_MATCH`.
- `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_ADD` registers 1 to 10 apps. Each item needs a bundle id, mobile measurement partner (MMP), app name, and platform.
- `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_UPDATE` renames 1 to 10 registrations.
- `AMAZON_ADS_MOBILE_APP_REGISTRATIONS_REMOVE` deletes one registration. A dry run does not delete it.
- `AMAZON_ADS_AD_TAGS_FIND` reads the ad tag. `maxResults` is 1. `tagCode` is data. DataDoe does not run it. Copy `tagId` to `adTagId` on a DSP event audience, and use the tag event name as `adTagEventName`.
- `AMAZON_ADS_IDENTITY_DELETION_REQUESTS_ADD` submits 1 to 500 deletion requests, one user each. Set `authorizeDeletion` to true. Each request uses scope `CONVERSIONS`, one target, and 1 to 9 match keys. DataDoe formats `EMAIL`, `PHONE`, `FIRST_NAME`, `LAST_NAME`, `CITY`, `STATE` and `POSTAL` by Amazon rules, then SHA-256 hashes them. Start `PHONE` with `+` or `00` and the country code. `ADDRESS` accepts only a SHA-256 digest. DataDoe does not hash a digest again. `MAID`, `MATCH_ID`, `RAMP_ID`, `REAL_ID`, `MERKLE_ID`, `KANTAR_ID`, `FIP` and `AREF_TOKEN` are sent as entered. DataDoe does not return the keys or values. A receipt does not confirm erasure. This Action needs PII access.

A conversion definition read needs `event_manager_view`. A conversion definition change needs `ads_data_manager_edit` or `event_manager_edit`. A mobile app read needs `event_manager_view`, and a mobile app change needs `event_manager_edit`. An ad tag read needs `event_manager_view` or `ads_data_manager_view`. An identity deletion needs `event_manager_edit`. An empty page is a successful read. Amazon reports each success and each error at the same index as the request.

### Brands and creative assets

#### `AMAZON_ADS_BRANDS_FIND`: Find ads brands

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads brands for Sponsored Brands campaigns
- Result: Brand details, including brand entity IDs.

#### `AMAZON_ADS_ASSETS_ADD`: Upload creative assets

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 5 (MCP)
- Description: Upload creative assets to the Creative Asset Library
- Result: Per-file asset id, version, and status.

#### `AMAZON_ADS_ASSETS_FIND`: Find creative assets

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find creative assets
- Result: Asset records and a nextToken for search.

#### Guide: Upload and find creative assets

Creative assets are images and videos in Amazon's Creative Asset Library. Upload a file first, then start `AMAZON_ADS_ASSETS_ADD`. The action stays in processing until Amazon finishes spec checks.

Eligibility follows Amazon's published coverage:

- Console launch on 2021-07-15: vendors, sellers, and KDP authors in the US, CA, and MX. [Creative assets](https://advertising.amazon.com/resources/whats-new/creative-assets)
- Sponsored Display and Ads API expansion on 2022-04-19: vendors and registered sellers in the US, CA, MX, BR, DE, ES, FR, IT, NL, UK, AE, AU, IN, and JP. [Sponsored Display creative assets](https://advertising.amazon.com/resources/whats-new/sponsored-display-creative-assets)

Create the file with `POST /files` in group `AD_ASSETS` (`PNG`, `JPG`, `MP4`, or `MOV`, up to 500MB), then `PUT` the bytes to the returned `uploadUrl` within 30 minutes. DataDoe then handles Amazon's own upload URL, which expires after 15 minutes, while the action runs. For video, MCP `files_create` should use `uploadMode: UPLOAD_URL`, which returns `{ file, uploadUrl }` and does not require `contentBase64`. Inline MCP upload stays limited to the smaller image size.

`AMAZON_ADS_ASSETS_ADD` uploads each file and registers it. Images can take up to 1 hour and videos up to 6 hours before the action completes. The result lists each file in `items` with its `assetId`, `assetVersion`, status, and spec-check `issues`. A failed action keeps `items` too, so assets Amazon already registered stay usable. Sellers must set `brandEntityId` (look it up with `AMAZON_ADS_BRANDS_FIND`). Vendors may omit it. `AMAZON_ADS_ASSETS_FIND` looks up assets by id or returns one search page plus `nextToken`.

DSP creative-asset upload is not available until DSP actions ship. Do not send `adProduct: AMAZON_DSP`.

Store page widgets should use store-library assets from `AMAZON_ADS_BRAND_STORE_ASSETS_ADD` until a widget's accepted asset id is confirmed. A Creative Asset Library id is not confirmed for store widgets.

### Attribution

#### `AMAZON_ADS_ATTRIBUTION_PUBLISHERS_FIND`: Find Attribution publishers

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Find Amazon Attribution publishers
- Result: Publisher IDs and names.

#### `AMAZON_ADS_ATTRIBUTION_ADVERTISERS_FIND`: Find Attribution advertisers

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Find Amazon Attribution advertisers
- Result: Advertiser IDs and names.

#### `AMAZON_ADS_ATTRIBUTION_MACRO_TAGS_FIND`: Find Attribution macro tags

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Find Amazon Attribution macro tags
- Result: Tags by advertiser and publisher.

#### `AMAZON_ADS_ATTRIBUTION_NON_MACRO_TAG_TEMPLATES_FIND`: Find Attribution tag templates

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Find Amazon Attribution tag templates
- Result: Templates with ID placeholders.

#### `AMAZON_ADS_ATTRIBUTION_REPORTS_FIND`: Find Attribution reports

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read a live Amazon Attribution report
- Result: Report rows, size, and cursor.

#### `AMAZON_ADS_ATTRIBUTION_TAGS_GENERATE`: Generate Attribution links

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Build an Amazon Attribution tracking link
- Result: Tracking URL and tag parameters.

### Account communication

#### `AMAZON_ADS_COMMUNICATION_CONTACTS_ADD`: Add ads communication contacts

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5 (API) / 5 (MCP)
- Description: Add account support contacts to the Amazon Ads account (Amazon open beta)
- Result: Created or already existing contacts. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_COMMUNICATION_CONTACTS_FIND`: Find ads communication contacts

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads account support contacts (Amazon open beta)
- Result: Contacts and a pagination token.

#### `AMAZON_ADS_COMMUNICATION_PREFERENCES_FIND`: Find ads communication preferences

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find Amazon Ads communication preferences and their categories (Amazon open beta)
- Result: Preferences, categories, and a pagination token.

#### `AMAZON_ADS_COMMUNICATION_PREFERENCES_UPDATE`: Update ads communication preferences

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 2 (API) / 2 (MCP)
- Description: Update Amazon Ads communication preferences (Amazon open beta)
- Result: Updated and previous preference for each item. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### Guide: Manage communication contacts and preferences (Amazon open beta)

These four Actions use Amazon's [Communications Preferences API](https://advertising.amazon.com/API/docs/en-us/guides/communications-preferences/get-started), which Amazon released as an open beta on 1 October 2026. Amazon may change it before general availability. The connected Amazon Ads user needs the account view permission for FIND and the account edit permission for ADD and UPDATE. These differ from the campaign permissions other Ads Actions use. Without them, the Action fails with a permission message. Communication preferences belong to the Amazon Ads profile of the Seller or Vendor: in DataDoe's tests, two marketplaces on the same Amazon Ads account had separate preferences with different IDs. Run FIND and UPDATE for each Seller or Vendor whose preferences you want to change. Amazon does not document whether contacts apply to one profile or to the whole Amazon Ads account.

`AMAZON_ADS_COMMUNICATION_CONTACTS_ADD` registers account support contacts. Amazon cannot edit or delete a contact through the API, so run the Action with `dryRun` first. Each contact has a `channel` (`EMAIL` or `PHONE`) and a `contactAddress` with exactly one of `emailAddress` or `phoneNumber`. Phone numbers use E.164, such as `+442071234567`. `contactPurpose` defaults to `ACCOUNT_SUPPORT`, the only purpose Amazon accepts. Optional `timeZone` accepts only Amazon's list of 59 IANA zones; zones such as `Europe/Lisbon` are rejected. DataDoe first lists the existing contacts and skips an address that already exists, returning it with `alreadyExists: true`. Other contacts are sent one per Amazon request. If Amazon lists more than 500 contacts on a channel, DataDoe cannot check them all, so the Action fails before adding any contact.

`AMAZON_ADS_COMMUNICATION_CONTACTS_FIND` and `AMAZON_ADS_COMMUNICATION_PREFERENCES_FIND` take one `channel`, plus optional `maxResults` (1 to 100) and `nextToken`. Contacts use `EMAIL` or `PHONE`. Preferences use `EMAIL` or `UI` (in-app messages).

Category IDs are not fixed values. Get `communicationPreferenceId` and `categoryId` from `AMAZON_ADS_COMMUNICATION_PREFERENCES_FIND`, then update with `AMAZON_ADS_COMMUNICATION_PREFERENCES_UPDATE`. `communicationsEnabled` is required. When it is `true`, send at least one `categoryPreferences` entry; Amazon would otherwise subscribe the account to every category. Send `communicationsEnabled: false` to stop every communication on that channel. DataDoe checks the IDs against the current preferences and sends Amazon the full category list: the current subscriptions with your changes applied. Categories you omit keep their current state. Each result item contains Amazon's updated `communicationPreference` and the `previousCommunicationPreference`.

For example, list email preferences:

```json
{
    "type": "AMAZON_ADS_COMMUNICATION_PREFERENCES_FIND",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "details": { "channel": "EMAIL" }
}
```

Then unsubscribe from one category and keep the channel enabled:

```json
{
    "type": "AMAZON_ADS_COMMUNICATION_PREFERENCES_UPDATE",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "communicationPreferences": [
            {
                "communicationPreferenceId": "your-communication-preference-id",
                "communicationsEnabled": true,
                "categoryPreferences": [
                    { "categoryId": "your-category-id", "isCategorySubscribed": false }
                ]
            }
        ]
    }
}
```

Add an email contact for account support:

```json
{
    "type": "AMAZON_ADS_COMMUNICATION_CONTACTS_ADD",
    "sellerOrVendorId": "your-seller-or-vendor-id",
    "dryRun": true,
    "details": {
        "communicationContacts": [
            {
                "channel": "EMAIL",
                "contactAddress": { "emailAddress": "ads-team@example.com" },
                "preferredContact": true,
                "timeZone": "Europe/London"
            }
        ]
    }
}
```

ADD accepts 5 contacts and UPDATE 2 preferences, through the API and MCP. DataDoe masks email addresses and phone numbers in its internal Amazon Ads call logs. The Action details and result keep the full values.

### Partner opportunities

Partner Network opportunities and Amazon account team recommendations. See [Amazon Ads Partner Opportunities](https://www.datadoe.com/hub/docs/datadoe-data/amazon-ads-partner-opportunities) for the Partner Network setup.

#### `AMAZON_ADS_PARTNER_OPPORTUNITIES_FIND`: Find partner opportunities

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5000 (API) / 10 (MCP)
- Description: Read one page of the Amazon Ads Partner Network catalog
- Result: Catalog metadata and a nextToken.

#### `AMAZON_ADS_PARTNER_RECOMMENDATIONS_APPLY`: Apply partner recommendations

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 100 (API) / 100 (MCP)
- Description: Apply Amazon account team recommendations that share one Partner Network opportunity
- Result: Accepted and rejected recommendation IDs.

#### `AMAZON_ADS_PARTNER_RECOMMENDATION_STATUS_FIND`: Find partner recommendation status

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 500 (API) / 500 (MCP)
- Description: Read the status of applied Partner Network recommendations
- Result: Campaign ID, recommendation ID, and Amazon status.

#### Guide: Partner Network recommendations

These are Amazon recommendations. Find, apply, and status Actions use a Partner Network account ID saved on the Amazon Ads connection.

- `AMAZON_ADS_PARTNER_OPPORTUNITIES_FIND` returns one catalog page, not the recommendation rows
- read recommendation rows from `amazon_ads_partner_opportunities` after the daily sync
- `AMAZON_ADS_PARTNER_RECOMMENDATIONS_APPLY` sends 1 to 100 recommendation IDs from one account-team opportunity
- dry run does not call Amazon, and HTTP 202 means Amazon accepted the request
- HTTP 202 does not mean the change is complete
- `AMAZON_ADS_PARTNER_RECOMMENDATION_STATUS_FIND` reads status for 1 to 500 IDs and does not apply them again

See [Amazon Ads Partner Opportunities](https://www.datadoe.com/hub/docs/datadoe-data/amazon-ads-partner-opportunities) for setup, the nine families, and why a table can be empty.

### Brand stores

Read and edit Amazon Brand Store pages, submit a draft, and read store insights. Page edits and submission are separate Actions.

#### `AMAZON_ADS_BRAND_STORES_FIND`: Find brand stores

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read Brand Home stores for this Ads profile. A store name also reads the Ads store record, including page titles and tags.
- Result: Store id, name, status, brand entity id, and any Ads store pages returned for the name.

#### `AMAZON_ADS_BRAND_STORE_PAGES_FIND`: Find brand store pages

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read live Brand Home pages for a store. The result has the page id, URL, name and status. Use the edition publish version to list pages in a draft.
- Result: Live page id, URL, name, status and a next token.

#### `AMAZON_ADS_BRAND_STORE_EDITIONS_FIND`: Find brand store editions

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read the editions of one brand store.
- Result: Edition id, name, store id and a next token.

#### `AMAZON_ADS_BRAND_STORE_EDITION_PUBLISH_VERSIONS_FIND`: Find brand store publish versions

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read publish versions for one edition. Status is draft or review in progress. The version lists every page in that draft, including pages that are not live.
- Result: Publish id, status, state and the page list for the version.

#### `AMAZON_ADS_BRAND_STORE_PAGE_CONTENT_FIND`: Find brand store page content

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read one page in an edition. An optional publish id selects that version. The content hash is the value a later page update must send.
- Result: Template, title, description, widgets and the content hash.

#### `AMAZON_ADS_BRAND_STORE_PAGES_UPDATE`: Update brand store pages

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Edit one or more pages in a draft. Replace the page content, or swap ASINs inside one widget. Fields you leave out of a content edit stay on the page, including the template and widgets. This Action saves the draft and leaves the edition unsubmitted. Amazon still reviews a later submission. A dry run reads the selected draft and returns the placements before and after the edit, plus each content change. Send the content hash from the page read. It does not save the draft.
- Result: A confirmed page is in `success`, with the content hash and the pages in the draft version. A confirmed ASIN swap lists the placements that changed under `appliedChanges`. An unconfirmed page is in `indeterminate`, with the page read after the write and the requested placements under `proposedChanges`. DataDoe does not count an unconfirmed page as saved and does not write it again. A rejected page is in `error`. Each item uses the same index as the request.

#### `AMAZON_ADS_BRAND_STORE_EDITION_PUBLISH_VERSIONS_SUBMIT`: Submit brand store edition

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Submit a publish version for Amazon review. Send the store id, edition id and publish id. Read the store pages again to check whether they are live. A dry run reads that version. When Amazon omits the page list, the result says the list is unavailable. An empty list means the version has no pages. It does not submit.
- Result: The publish state and status Amazon returned for each version. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_BRAND_STORE_PAGE_ASINS_FIND`: Find brand store page ASINs

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 30 (API) / 25 (MCP)
- Description: Read product placements on the selected pages, including nested tiles. Pinned and excluded lists are marked separately from explicit placements. Dynamic selections are marked separately from explicit ASINs.
- Result: Each placement path, ASIN, occurrence and kind.

#### `AMAZON_ADS_BRAND_STORE_VERSIONS_COMPARE`: Compare brand store versions

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Compare one page with another readable version or a snapshot you kept. Compare only versions you can read.
- Result: Leaf differences, including widget and ASIN changes.

#### `AMAZON_ADS_BRAND_STORE_PAGES_VALIDATE`: Check brand store page content

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Run Amazon pre-moderation for store components. This check leaves the store unchanged. Amazon still reviews the edition after you submit. The default path keeps the legacy pre-moderation request and stays a read. Send workflow v1 to use the Amazon Ads moderation API. A live v1 check creates a review request and needs write access. That path maps text, image, and ASIN subtypes, accepts optional video and URL components, and splits more than 20 components without dropping any. Resume pending v1 reviews with AMAZON_ADS_MODERATIONS_FIND.
- Result: Amazon pre-moderation findings for the components you sent. A v1 check also returns pending moderation ids and the original field and index of each component.

#### `AMAZON_ADS_BRAND_STORE_INSIGHTS_FIND`: Find brand store insights

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 8 (API) / 8 (MCP)
- Description: Read one metric at a time for a date, page, source, tag or store. Failed, empty and zero values stay distinct. Filter source or tag, not both.
- Result: Rows joined by dimension, plus the status of each metric. When more rows remain, narrow the date range or filters and request that metric again.

#### `AMAZON_ADS_BRAND_STORE_QUALITY_FIND`: Find brand store quality

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 7 (API) / 7 (MCP)
- Description: Read quality metrics from the same store insights sources. Score, recommendations, completed recommendations, contributors, dwell and peer dwell are date oriented. DWELL_TIME is the store total. Omit the dimension on Stores Analytics. On the beta source, set the dimension to STORE.
- Result: Rows joined by dimension, plus the status of each quality metric. When more rows remain, narrow the date range or filters and request that metric again.

#### `AMAZON_ADS_BRAND_STORE_ASIN_ENGAGEMENTS_FIND`: Find brand store ASIN engagement

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 8 (API) / 8 (MCP)
- Description: Read ASIN engagement for a store. TOTAL_CLICKS and TOTAL_VIEWS are Stores Analytics store totals and do not send an ASIN dimension. The beta source rejects those two metrics. It can filter the other metrics by a lifecycle cohort.
- Result: ASIN rows and the status of each metric. When more rows remain, narrow the date range or filters and request that metric again.

#### `AMAZON_ADS_PRODUCT_METADATA_FIND`: Find Ads product metadata

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read Ads product metadata beside listing details. Ads eligibility does not show whether a product can be placed on a store page.
- Result: Product metadata for the requested page of ASINs.

#### `AMAZON_ADS_BRAND_STORE_ASSETS_FIND`: Find brand store assets

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read Sponsored Brands store-library assets. This list is brandLogo media. A hero widget needs an image URL. DataDoe has not confirmed which returned ids other widgets accept or which Creative Asset Library files a widget can use.
- Result: Asset id, name, media type and URL.

#### `AMAZON_ADS_BRAND_STORE_ASSETS_ADD`: Add brand store assets

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 5 (API) / 5 (MCP)
- Description: Upload a PNG or JPEG brand logo under 1 MB and at least 400 by 400 pixels. A dry run checks the file and does not upload it. DataDoe has not confirmed which widgets accept the returned id.
- Result: The store-library asset id Amazon returned for each file. When Amazon accepts only some items, every request item is in `success`, `partialSuccess` or `error`. Each item uses the same index as the request. The message names only the first few errors.

#### `AMAZON_ADS_BRAND_STORE_ADS_FIND`: Find brand store ads

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read Sponsored Brands ads or the creative versions of one ad. Filter by store id or page id to find Store Spotlight and store landing pages. This read leaves the storefront unchanged.
- Result: Ads or creative versions, plus a next token when Amazon returns one.

#### Guide: Edit brand store pages

Brand store Actions use the marketplace of the selected Ads connection.

Page editing and submission are separate:

1. Read the draft with `AMAZON_ADS_BRAND_STORE_PAGE_CONTENT_FIND` and keep `contentHash`.
2. Send `AMAZON_ADS_BRAND_STORE_PAGES_UPDATE` with that hash, using `replaceContent` for the template, title, description and widgets, or `replaceAsins` to swap ASINs inside one `widgetPath`.
3. Send `AMAZON_ADS_BRAND_STORE_EDITION_PUBLISH_VERSIONS_SUBMIT` with the store id, edition id and publish id when you want Amazon to review the draft.

An update saves the draft and leaves the edition unsubmitted. A successful submission sends the draft for Amazon's review. Read the live pages again to see whether the store is published.

`dryRun` for a page update reads the selected draft and returns each placement before and after the edit, plus each content change. A submission dry run reads the selected publish version and reports the manifest status. When Amazon omits the page list, the status is unavailable. An empty list means the version has no pages and the status is ready. Neither dry run saves or submits. A dry run does not upload assets or create ads. Page updates need the Amazon permission `amazon_stores_edit`. A denied update says the edition was not submitted.

Send one page per update item. A confirmed page is in `success`. An unconfirmed page is in `indeterminate`, and DataDoe does not write that page again. A failure before Amazon receives the edit is an error, not an unconfirmed write. A rejected page is in `error`. `proposedChanges` lists the placements from the request. A failed item is not sent again with the items Amazon already accepted. If the draft changes between the read and the write, the update stops.

ASIN swaps keep repeated ASINs, order and paths. Pinned and excluded lists change only when `widgetPath` points at them. Dynamic selections stay in place unless you set `includeDynamic`.

Live page lists from Brand Home contain id, URL, name and status. Use the publish version to list pages in a draft.

#### Guide: Read brand store insights

`AMAZON_ADS_BRAND_STORE_INSIGHTS_FIND` requests one metric at a time, then joins rows by dimension and date. A failed metric, an empty metric and a zero value stay distinct.

Keep these limits in mind:

- `VISITORS` is available for `DATE` only
- filter `sourceFilter` or `tagFilter`, not both
- quality metrics use `AMAZON_ADS_BRAND_STORE_QUALITY_FIND`
- ASIN engagement uses `AMAZON_ADS_BRAND_STORE_ASIN_ENGAGEMENTS_FIND`

The default source is Stores Analytics and needs `brandEntityId`. `adsApiBeta` needs `storeId`. Ads product metadata does not show whether a product can be placed on a store page.

When more rows remain, narrow the date range or filters and request that metric again.

### DSP supplier proposals

Inspect proposals, proposed deals and history. Cancel an eligible Amazon Media draft or discard its pending revision.

#### `AMAZON_ADS_DSP_SUPPLIER_PROPOSAL_DESTINATIONS_FIND`: Find DSP proposal destinations

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: List manager destinations. This list cannot establish advertiser ownership. Requires inventory_view. Keep filters unchanged with nextToken.
- Result: supplierProposalDestinations with IDs, names, descriptions, countries and totalResults, plus a signed nextToken when more rows exist.

#### `AMAZON_ADS_DSP_SUPPLIER_PROPOSALS_FIND`: Find DSP supplier proposals

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: List only proposals assigned to the mapped advertiser. Requires inventory_view. Keep filters unchanged with nextToken.
- Result: supplierProposals with IDs, status, state, versions, dates, notes and deal IDs, plus a signed nextToken when more rows exist.

#### `AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEALS_FIND`: Find DSP proposed deals

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Find current deal terms for the mapped advertiser, including cancelled deals. Requires inventory_view. Keep filters unchanged with nextToken.
- Result: supplierProposedDeals including cancelled rows, dealStatus, state, pricing, terms, targeting and forecast, plus a signed nextToken when more rows exist.

#### `AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEAL_HISTORICAL_VERSIONS_FIND`: Find DSP proposed deal history

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Select one proposed deal and one destination to inspect its versions. Requires inventory_view. Keep filters unchanged with nextToken.
- Result: supplierProposedDealHistoricalVersions with parent, deal, approvals, terms and current pending draft indicator, plus a signed nextToken when more rows exist.

#### `AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEALS_REMOVE`: Cancel DSP proposed deals

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Cancel up to 10 DRAFT or CANCELLED Amazon Media deals without a publisher deal. Requires inventory_view and inventory_edit. Preview with dryRun and use confirmationKey as idempotencyKey after confirmation.
- Result: Ordered outcomes with supplierProposedDeal and refreshed parent proposal dates.

#### `AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEAL_REVISIONS_REMOVE`: Discard DSP draft revisions

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 15 (API) / 15 (MCP)
- Description: Discard up to 15 Amazon Media DRAFT_REVISION changes with prior approval. Requires inventory_view and inventory_edit. Preview with dryRun and use confirmationKey as idempotencyKey after confirmation.
- Result: Ordered outcomes with supplierProposedDealRevision and refreshed parent proposal dates.

#### Guide: Review and remove DSP drafts

An admin must confirm the regional manager in account settings. Reads require inventory_view. Changes also require inventory_edit.
Start with AMAZON_ADS_DSP_SUPPLIER_PROPOSAL_DESTINATIONS_FIND using {}. Use AMAZON_ADS_DSP_SUPPLIER_PROPOSALS_FIND with {"statusFilter":{"include":["DRAFT"]}} or AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEALS_FIND with {"supplierProposalIdFilter":{"include":["123"]}}. Keep filters and sort unchanged when paging.
For AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEAL_HISTORICAL_VERSIONS_FIND send {"supplierProposalDestinationIdFilter":{"include":["1"]},"supplierProposedDealIdFilter":{"include":["42"]}}. History supports Amazon Media, Publisher Cloud and Publisher Direct.
AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEALS_REMOVE cancels up to 10 unpublished drafts. AMAZON_ADS_DSP_SUPPLIER_PROPOSED_DEAL_REVISIONS_REMOVE discards up to 15 pending revisions and restores approved terms. Both are Amazon Media only. Send {"supplierProposedDealIds":["42"]} with dryRun true in the envelope. Show every deal, parent, version, status and effect to the user. After explicit confirmation, send the same details with dryRun false and the returned confirmationKey as idempotencyKey. Check each outcome and refreshed parent dates. Never resubmit an uncertain change.

### Sponsored Display brand safety

Read and change the Sponsored Display website, creator, and app exclusion lists. Adding entries keeps the current list. Clearing a list needs confirmClear and removes every entry of that one list.

#### `AMAZON_ADS_SD_DOMAIN_LIST_FIND`: Find Sponsored Display domain list

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read the Sponsored Display domain list for this Ads profile. The first read returns the current entries. Later pages and a single change use nextToken or changeId, not both. A domain entry is a website or a creator tag. One creator tag blocks every tag of that creator. Amazon keeps about 90 days of changes, newest first, and the same history covers the app list.
- Result: List id, name, marketplace, entry count, and recent changes. The first read includes up to 100 entries. A longer list reports the full count and says the entries were shortened. Signed file addresses are not returned.

#### `AMAZON_ADS_SD_DOMAIN_LIST_ADD`: Add Sponsored Display domain list entries

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 200 (API) / 50 (MCP)
- Description: Add websites or creator tags to one Sponsored Display domain list. Send 1 to 200 names in the API, or 1 to 50 in chat. Each name can be 250 characters. This keeps the entries already on the list. An empty list of names does not clear the list. DataDoe reads the list first and confirms the list ID, profile, and marketplace. Amazon accepts the change and finishes it later. Read the list with the returned change ID to see the result. Do not send the same add again while that change is pending.
- Result: The list ID, the entry count before the change, and the Amazon change ID and status.

#### `AMAZON_ADS_SD_DOMAIN_LIST_CLEAR`: Clear Sponsored Display domain list

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Remove every website and creator tag from one Sponsored Display domain list. Run a dry run to see the profile scope, marketplace, and current count before confirming. To clear, send the list ID and confirmClear set to true. The list ID and the app list stay in place. Wait for any changes on either list to finish before clearing.
- Result: The list ID, the entry count before the clear, and the Amazon change ID and status. A finished clear lists only the entries Amazon could not remove.

#### `AMAZON_ADS_SD_APP_LIST_FIND`: Find Sponsored Display app list

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: not limited, every call counts as 1 item
- Description: Read the Sponsored Display app list for this Ads profile. The first read returns the current apps. Later pages and a single change use nextToken or changeId, not both. Amazon keeps about 90 days of changes, newest first, and the same history covers the domain list.
- Result: List id, name, marketplace, entry count, and recent changes. The first read includes up to 100 entries. A longer list reports the full count and says the entries were shortened. Signed file addresses are not returned.

#### `AMAZON_ADS_SD_APP_LIST_ADD`: Add Sponsored Display app list entries

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 200 (API) / 50 (MCP)
- Description: Add app IDs to one Sponsored Display app list. Send 1 to 200 IDs in the API, or 1 to 50 in chat. This keeps the apps already on the list. An empty list of IDs does not clear the list. DataDoe reads the list first and confirms the list ID, profile, and marketplace. Amazon accepts the change and finishes it later. Read the list with the returned change ID to see the result. Do not send the same add again while that change is pending.
- Result: The list ID, the entry count before the change, and the Amazon change ID and status.

#### `AMAZON_ADS_SD_APP_LIST_CLEAR`: Clear Sponsored Display app list

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Remove every app from one Sponsored Display app list. Run a dry run to see the profile scope, marketplace, and current count before confirming. To clear, send the list ID and confirmClear set to true. The list ID and the domain list stay in place. Wait for any changes on either list to finish before clearing.
- Result: The list ID, the entry count before the clear, and the Amazon change ID and status. A finished clear lists only the apps Amazon could not remove.

#### Guide: Sponsored Display brand safety lists

These Actions read and change the Sponsored Display exclusion lists on the selected Ads profile.

- `AMAZON_ADS_SD_DOMAIN_LIST_FIND` and `AMAZON_ADS_SD_APP_LIST_FIND` read one list. The first read includes entries. Use `nextToken` or `changeId`, not both.
- `AMAZON_ADS_SD_DOMAIN_LIST_ADD` accepts 1 to 200 domain names in the API and 1 to 50 in chat. Each name can be 250 characters. A creator tag blocks every tag of that creator. The add keeps existing entries.
- `AMAZON_ADS_SD_APP_LIST_ADD` accepts 1 to 200 app ids in the API and 1 to 50 in chat. Amazon names that array `appId`.
- A clear needs `confirmClear: true`. It removes every entry and keeps the list id. Clearing the domain list leaves the app list in place.
- An empty add does not clear a list. DataDoe does not split a write or send it again to check a pending change.
- Read the returned change id to follow PENDING, IN_PROGRESS, and the final status. A clear result lists only entries Amazon could not remove.

DataDoe reads the list before adding or clearing entries to verify the list ID and marketplace. If FIND is paused, wait until the retry time before using ADD or CLEAR for that list. A paused ADD or CLEAR still allows FIND when Amazon permits reads. The other list has its own access state.

Use FIND for exclusion entries and change history. The Ads Profile Capabilities table reports access pauses after its next check.

### AMC custom models

Prepare training data, train a model, score data, and load the output into an AMC dataset. Model output stays in AMC. These Actions need a North American AWS Clean Rooms-backed AMC instance.

#### `AMAZON_ADS_AMC_ML_INPUT_CHANNELS_FIND`: Find AMC ML input channels

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read ML input channels for the AMC instance connected to this Seller or Vendor. Omit the id to list a page. Send mlInputChannelId to retrieve one channel. Custom models need a North American AWS Clean Rooms-backed instance. A READY AMC binding alone is not enough.
- Result: Resource id, status, statusReason, pending flag, and the fields Amazon returns for that resource. A list page also returns nextToken. Use the resource id in the next Action.

#### `AMAZON_ADS_AMC_ML_INPUT_CHANNELS_ADD`: Create an AMC ML input channel

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Create one ML input channel. Send name, configuredModelAlgorithmAssociationArn, enforceUserLevelTargeting, and query with SQL plus whole-hour UTC timeWindowStart and timeWindowEnd. The SQL must read from AMC tables that end in _for_audiences. CSV or PARQUET, description, and aggregation controls are optional. Amazon accepts the create and finishes it later. Use FIND to follow the channel.
- Result: The Amazon resource id, status, statusReason, and whether the work is still pending. Use FIND with that id until the status is ACTIVE or a failure. An Action that stays IN_PROGRESS is waiting for Amazon to confirm the write. Do not start another copy. Every write needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_ML_INPUT_CHANNELS_REMOVE`: Delete an AMC ML input channel

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Delete one ML input channel by mlInputChannelId. DataDoe does not cascade deletes. Amazon reports a dependency error when a trained model still uses the channel.
- Result: The Amazon resource id, status, statusReason, and whether deletion is still pending. Use FIND with that id to confirm the resource is gone. Only a NOT_FOUND or RESOURCE_ID_NOT_FOUND error confirms deletion. Do not wait for ACTIVE after a delete. Every delete needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_TRAINED_MODELS_FIND`: Find AMC trained models

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read trained models for the AMC instance connected to this Seller or Vendor. Omit the id to list a page. Send trainedModelId to retrieve one model, including channel references, compute, audience and export eligibility, metric and log status, and expiry when Amazon supplies them.
- Result: Resource id, status, statusReason, pending flag, and the fields Amazon returns for that resource. A list page also returns nextToken. Use the resource id in the next Action.

#### `AMAZON_ADS_AMC_TRAINED_MODELS_ADD`: Train an AMC custom model

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Create one trained model. Send name, configured algorithm association ARN, targeting setting, resourceConfig with instance type, count and volume size, and 1 to 20 named mlInputChannels. Incremental training channels count toward the same 20. Amazon accepts the create and trains later. Use FIND to follow the model.
- Result: The Amazon resource id, status, statusReason, and whether the work is still pending. Use FIND with that id until the status is ACTIVE or a failure. An Action that stays IN_PROGRESS is waiting for Amazon to confirm the write. Do not start another copy. Every write needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_TRAINED_MODELS_REMOVE`: Delete an AMC trained model

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Delete one trained model by trainedModelId. Deleting a queued or running model also cancels training. There is no separate cancel Action.
- Result: The Amazon resource id, status, statusReason, and whether deletion is still pending. Use FIND with that id to confirm the resource is gone. Only a NOT_FOUND or RESOURCE_ID_NOT_FOUND error confirms deletion. Do not wait for ACTIVE after a delete. Every delete needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_INFERENCE_JOBS_FIND`: Find AMC inference jobs

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read inference jobs for the AMC instance connected to this Seller or Vendor. Omit the id to list a page. Send trainedModelInferenceJobId to retrieve one job, including model, channel, status, eligibility, metric and log status, and expiry when Amazon supplies them.
- Result: Resource id, status, statusReason, pending flag, and the fields Amazon returns for that resource. A list page also returns nextToken. Use the resource id in the next Action.

#### `AMAZON_ADS_AMC_INFERENCE_JOBS_ADD`: Start an AMC inference job

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Create one inference job. Send name, trainedModelId, mlInputChannelId, targeting setting, and compute type and count. DataDoe checks that the model and channel are ready. Amazon accepts the create and scores later. Predictions stay in AMC.
- Result: The Amazon resource id, status, statusReason, and whether the work is still pending. Use FIND with that id until the status is ACTIVE or a failure. An Action that stays IN_PROGRESS is waiting for Amazon to confirm the write. Do not start another copy. Every write needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_INFERENCE_JOBS_REMOVE`: Delete an AMC inference job

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Delete one inference job by trainedModelInferenceJobId. The trained model and ML input channel stay in place.
- Result: The Amazon resource id, status, statusReason, and whether deletion is still pending. Use FIND with that id to confirm the resource is gone. Only a NOT_FOUND or RESOURCE_ID_NOT_FOUND error confirms deletion. Do not wait for ACTIVE after a delete. Every delete needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_MODELED_DATASETS_FIND`: Find AMC modeled datasets

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read modeled datasets for the AMC instance connected to this Seller or Vendor. Omit the id to list a page. Send modeledDatasetId to retrieve one dataset, including schema, name, description, and status.
- Result: Resource id, status, statusReason, pending flag, and the fields Amazon returns for that resource. A list page also returns nextToken. Use the resource id in the next Action.

#### `AMAZON_ADS_AMC_MODELED_DATASETS_ADD`: Create an AMC modeled dataset

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Create one modeled dataset. The name starts with a lowercase letter and has only lowercase letters, digits and underscores. Send schema.tableColumns with 1 to 50 named typed columns. schema.userIdColumnName must name a declared STRING column.
- Result: The Amazon resource id, status, statusReason, and whether the work is still pending. Use FIND with that id until the status is ACTIVE or a failure. An Action that stays IN_PROGRESS is waiting for Amazon to confirm the write. Do not start another copy. Every write needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_MODELED_DATASETS_REMOVE`: Delete an AMC modeled dataset

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Delete one modeled dataset by modeledDatasetId. A dry run names the exact target. Amazon reports a dependency conflict when an upload job still uses the dataset.
- Result: The Amazon resource id, status, statusReason, and whether deletion is still pending. Use FIND with that id to confirm the resource is gone. Only a NOT_FOUND or RESOURCE_ID_NOT_FOUND error confirms deletion. Do not wait for ACTIVE after a delete. Every delete needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### `AMAZON_ADS_AMC_MODELED_DATASET_UPLOAD_JOBS_FIND`: Find AMC modeled dataset upload jobs

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Read modeled dataset upload jobs for the AMC instance connected to this Seller or Vendor. Omit the id to list a page. Send modeledDatasetUploadJobId to retrieve one job, including dataset, source, strategy, estimated row count, and source expiry. Amazon has no delete operation for upload jobs.
- Result: Resource id, status, statusReason, pending flag, and the fields Amazon returns for that resource. A list page also returns nextToken. Use the resource id in the next Action.

#### `AMAZON_ADS_AMC_MODELED_DATASET_UPLOAD_JOBS_ADD`: Upload model output into an AMC dataset

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 1 (API) / 1 (MCP)
- Description: Create one upload job. Send modeledDatasetId, exactly one source, and updateStrategy APPEND_TO_EXISTING_DATA or OVERWRITE_EXISTING_DATA. A dry run highlights replacement. Model output stays in AMC.
- Result: The Amazon resource id, status, statusReason, and whether the work is still pending. Use FIND with that id until the status is ACTIVE or a failure. An Action that stays IN_PROGRESS is waiting for Amazon to confirm the write. Do not start another copy. Every write needs a dry run first. Send the same request with its confirmationKey as idempotencyKey to run it.

#### Guide: AMC custom models

These Actions prepare training data, train a model, score data, and load the output into an AMC dataset. Model output stays in AMC.

- They need AMC enabled for the Seller or Vendor, and the connected AMC instance must be a completed North American instance that uses AWS Clean Rooms. A READY binding alone is not enough. DataDoe never uses another instance of the same AMC account.
- AMC must be connected with the Amazon Ads connection that the Seller or Vendor uses now. If either changes before the Action runs, the Action stops and sends no write.
- Each FIND lists a page when you omit the id, or retrieves one resource when you send the id. `maxResults` is 1 to 100 and defaults to 25. `nextToken` applies to list only.
- A create returns the resource id in `success[0]`. Use that id in the next Action. Amazon accepts the request and finishes later. Use FIND until the status is ACTIVE or a failure. Do not treat acceptance as completion.
- A delete returns the same resource id. Use FIND to confirm the resource is gone. FIND then fails with the code `NOT_FOUND` or `RESOURCE_ID_NOT_FOUND`. Any other error does not confirm the delete.
- Every create and delete needs a dry run first. The dry run returns `confirmationKey`, `cleanRoomId` and the parts that apply: `queryWindow`, `compute`, `dependencies`, `overwrite` and `deletion`. It sends nothing to Amazon, so it does not check that the instance uses AWS Clean Rooms or that the dependencies exist.
- To run the write, check the dry run, then send the same request with `dryRun` false and the `confirmationKey` as `idempotencyKey`. One key runs one write. If the request, the AMC instance or the Amazon Ads connection changes, do the dry run again.
- If Amazon does not confirm a write, the Action stays IN_PROGRESS and DataDoe does not send the write again. For a delete, DataDoe keeps checking whether the resource is gone. For a create, DataDoe cannot confirm the result later, because Amazon does not show which request created a resource. Use FIND to look for it. A matching resource can come from another tool that uses the same AMC instance. After 24 hours without confirmation, the Action ends with ERROR. Use FIND to check before you start it again.
- Upload jobs have no delete Action. Deleting a queued or running trained model also cancels training.

The SQL of an ML input channel must read from AMC tables that end in `_for_audiences`. Example create details for an ML input channel:

```json
{
  "name": "training-channel",
  "configuredModelAlgorithmAssociationArn": "<CONFIGURED_MODEL_ALGORITHM_ASSOCIATION_ARN>",
  "enforceUserLevelTargeting": false,
  "query": {
    "sql": "SELECT user_id FROM conversions_for_audiences",
    "timeWindowStart": "2026-01-01T00:00:00Z",
    "timeWindowEnd": "2026-01-02T00:00:00Z"
  }
}
```

Replace `<CONFIGURED_MODEL_ALGORITHM_ASSOCIATION_ARN>` with the ARN of your configured model algorithm association in AWS Clean Rooms ML.

A pending create result looks like `{"success":[{"index":0,"mlInputChannelId":"channel-1","status":"CREATE_IN_PROGRESS","statusReason":null,"pending":true}],"error":[]}`. After FIND returns `status: "ACTIVE"`, send that `mlInputChannelId` to training.

See [AMC custom models](https://www.datadoe.com/hub/docs/datadoe-features/amc#can-i-use-amc-custom-models).

### Moderations

Submit ad or Brand Store components for Amazon review, retrieve those review requests, and read moderation for existing ads. A successful submit creates a review request. It does not approve an ad or store.

#### `AMAZON_ADS_MODERATIONS_ADD`: Submit Amazon Ads moderation

- Access: Write
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Submit 1 to 10 review requests. Each request has 1 to 20 components. An AD request needs an ad product. A BRAND_STORE request sends an empty store subject. Send DSP requests separately from sponsored ads and Brand Store requests. A successful response creates a review request. It does not approve an ad or store. A dry run checks the request and does not submit it. Retrieve results with AMAZON_ADS_MODERATIONS_FIND before the 1-hour deadline. Do not send the same create again after an unconfirmed response.
- Result: Each input index, moderation id, creation time, retrieval deadline, and PENDING_REVIEW, or the error for that item.

#### `AMAZON_ADS_MODERATIONS_FIND`: Find Amazon Ads moderation results

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 100 (API) / 100 (MCP)
- Description: Retrieve 1 to 100 moderation ids created by this account. These ids are not ad ids. The default accountScope is PROFILE. Send accountScope DSP to resume a DSP create. Pending reviews stay PENDING_REVIEW. Completed components keep APPROVED or REJECTED. Association reviews keep SERVABLE or LIMITED_SERVABILITY. Publisher reviews keep ELIGIBLE or LIMITED_ELIGIBILITY. Publisher review can be absent. Violation text is returned without HTML. NOT_FOUND can mean a wrong account, an invalid id, or an expired request. Resume with the pending ids. Optional polling retries only pending ids and stops before the 1-hour deadline.
- Result: Each moderation, reviewer, component result, sanitized violation, pending ids, and any missing ids.

#### `AMAZON_ADS_AD_MODERATIONS_FIND`: Find Amazon Ads ad moderation

- Access: Read
- Accounts: Sellers and Vendors
- Requires PII access: no
- Max items: 10 (API) / 10 (MCP)
- Description: Query 1 to 10 ad ids with exactly one of Sponsored Products, Sponsored Brands, Sponsored Display, or Amazon DSP. Or query 1 to 10 DSP association ids alone. Sponsored Television, Brand Stores, mixed modes, and pagination tokens are rejected. Amazon can omit a subject. Unmatched ids are listed separately and are not treated as approved or rejected. Publisher review can be absent. Association changes can take time to appear.
- Result: Matched ads or associations with Amazon Ads and publisher reviews, plus unmatched ids.

#### Guide: Review ad and store components

Use these Actions to check components before you create an ad, then read the findings. A successful submit creates a review request. It does not approve an ad or store.

- `AMAZON_ADS_MODERATIONS_ADD` accepts 1 to 10 review requests. Each request has 1 to 20 components. An AD request needs an ad product and cannot send an existing ad id. A BRAND_STORE request sends an empty store subject. Send DSP requests separately from sponsored ads and Brand Store requests. Sponsored and store creates use the Ads profile. DSP creates use the DSP advertiser. A dry run checks the request and does not submit it.
- `AMAZON_ADS_MODERATIONS_FIND` reads 1 to 100 moderation ids from the same account that created them. These ids are not ad ids. Send `accountScope: "DSP"` to resume a DSP create. The default is the Ads profile. Resume with the pending ids. Optional polling retries only pending ids and stops before the 1-hour deadline.
- `AMAZON_ADS_AD_MODERATIONS_FIND` reads 1 to 10 ad ids with one ad product, or 1 to 10 DSP association ids. DSP queries use the DSP advertiser, or a global Ads account on the region primary marketplace. Amazon can omit a subject. Unmatched ids are listed separately.

Example ADD details:

```json
{
  "moderations": [
    {
      "subjectType": "AD",
      "subjectDetails": { "adSubject": { "adProduct": "SPONSORED_PRODUCTS" } },
      "components": [
        {
          "id": "headline-1",
          "componentType": "TEXT",
          "content": { "textComponentContent": { "text": "Summer sale", "textType": "HEADLINE" } }
        }
      ]
    }
  ]
}
```

Example FIND details: `{ "moderationIds": ["moderation-id"], "accountScope": "PROFILE" }`

Example ad query details: `{ "adIds": ["ad-id"], "adProduct": "SPONSORED_PRODUCTS" }`

Brand Store page checks keep the legacy pre-moderation path by default. Send `workflow: "v1"` on `AMAZON_ADS_BRAND_STORE_PAGES_VALIDATE` to use this moderation API. A live v1 check needs write access. Resume pending store reviews with `AMAZON_ADS_MODERATIONS_FIND`.

Example Store v1 details:

```json
{
  "locale": "en-US",
  "workflow": "v1",
  "textComponents": [{ "id": "t1", "componentType": "HEADLINE", "text": "Summer sale" }],
  "videoComponents": [{ "id": "v1", "url": "https://example.com/a.mp4" }],
  "urlComponents": [{ "id": "u1", "url": "https://example.com" }]
}
```
