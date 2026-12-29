# B2B Product Opportunities (Recommended for You)

- BigQuery table name: `amazon_b2b_product_opportunities_recommended_for_you`
- Available in: Seller Central
- Data scheme index: ../data-scheme.md

Products Amazon recommends this seller offer to Amazon Business buyers. Seller Central only. The marketplaces are the US, Spain, the UK, France, Germany, Italy, India and Japan. Amazon refreshes the list about once a week and returns only the current list, up to 10,000 rows. DataDoe keeps each pull. Filter sp_connection_id, marketplace_id and report_id together before you count products. The report_date column is the marketplace day Amazon created the report, and two connections can share that day. This is not Manage Quotes.

- Source type: `SELLER_CENTRAL`
- Source ID: `9f9e646b037cef9cde57d549325f05ca2beb9c43d3651a57e8c6408bf6f1a439`
- Requires a date period: no
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=9f9e646b037cef9cde57d549325f05ca2beb9c43d3651a57e8c6408bf6f1a439

## Fetch periods

- `INITIAL` (-1 days)
- `RECURRING_WEEKLY` (-1 days)

## Search aliases

- b2b recommendations
- amazon business opportunities
- products to offer

## Columns (34)

- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `report_date` (`DATE`, required) — Marketplace day Amazon created the report. Use it as a day filter. Two connections can share this day, so it does not select one pull on its own.
- `report_id` (`TEXT`, required) — Amazon report id for this pull. Filter it with sp_connection_id and marketplace_id to select one pull. A later week uses a new id and keeps this one.
- `exported_at` (`DATE`, required) — Time DataDoe last wrote this row.
- `asin` (`TEXT`, required) — Amazon Standard Identification Number. Unique within one snapshot.
- `item_name` (`TEXT`, nullable)
- `link` (`TEXT`, nullable) — Link to the Amazon product detail page.
- `brand` (`TEXT`, nullable)
- `category` (`TEXT`, nullable)
- `sub_category` (`TEXT`, nullable) — Secondary product category. Amazon may include a numeric prefix, such as 3000 Shoe Accessories.
- `lowest_price_last_week` (`NUMBER`, nullable) — Lowest offer price on the product in the last week.
- `lowest_price_last_week_currency_code` (`TEXT`, nullable) — ISO 4217 currency code of lowest_price_last_week.
- `has_fba_offer` (`LOGIC`, nullable) — At least one Fulfillment by Amazon offer exists.
- `offer_count` (`NUMBER`, nullable) — Number of active offers, including Amazon Retail.
- `has_amazon_offer` (`LOGIC`, nullable) — An active Amazon Retail offer exists.
- `has_offer_with_vat_invoice_generation` (`LOGIC`, nullable) — At least one offer comes from a seller with automated VAT invoice generation, so the buyer gets a downloadable VAT invoice.
- `review_count` (`NUMBER`, nullable) — Number of customer reviews.
- `b2b_sales_rank` (`NUMBER`, nullable) — Category sales rank based only on Amazon Business purchases.
- `b2b_sales_rank_growth` (`TEXT`, nullable) — Growth of the business sales rank over the past 30 days, relative to the category: HIGH, MEDIUM, or LOW.
- `page_views` (`TEXT`, nullable) — Page views over the past 30 days: HIGH, MEDIUM, or LOW.
- `product_performance` (`TEXT`, nullable) — Sales to Amazon Business customers over the past 30 days: TIER_1, TIER_2, or TIER_3. TIER_1 is the strongest. Empty when Amazon omits it.
- `part_number` (`TEXT`, nullable) — Manufacturer part number.
- `ean` (`TEXT`, nullable) — European Article Number.
- `upc` (`TEXT`, nullable) — Universal Product Code.
- `model_number` (`TEXT`, nullable)
- `isbn` (`TEXT`, nullable) — International Standard Book Number.
- `is_brand_you_offer` (`LOGIC`, nullable) — The product shares a brand with at least one of the seller's active offers.
- `is_category_you_offer` (`LOGIC`, nullable) — The product shares a category with at least one of the seller's active offers.
- `is_product_on_amazon` (`LOGIC`, nullable) — The product is listed on Amazon.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
