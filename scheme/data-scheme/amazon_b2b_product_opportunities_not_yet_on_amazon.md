# B2B Product Opportunities (Not yet on Amazon)

- BigQuery table name: `amazon_b2b_product_opportunities_not_yet_on_amazon`
- Available in: Seller Central
- Data scheme index: ../data-scheme.md

Products Amazon Business buyers are looking for that are not on Amazon yet. Seller Central only. The marketplaces are the US, Spain, the UK, France, Germany, Italy, India and Japan. Amazon refreshes the list about once a week and returns only the current list. These rows have no Amazon Standard Identification Number (ASIN). The opportunity_key column identifies a row inside one pull. Filter sp_connection_id, marketplace_id and report_id together before you count products. The report_date column is the marketplace day Amazon created the report, and two connections can share that day. This is not Manage Quotes.

- Source type: `SELLER_CENTRAL`
- Source ID: `f9762a0f5204eb0762fe493832e123e81a516481e8ac00c6cd1e72c4b0344ce9`
- Requires a date period: no
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=f9762a0f5204eb0762fe493832e123e81a516481e8ac00c6cd1e72c4b0344ce9

## Fetch periods

- `INITIAL` (-1 days)
- `RECURRING_WEEKLY` (-1 days)

## Search aliases

- not yet on amazon
- b2b product demand
- missing products

## Columns (20)

- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `report_date` (`DATE`, required) — Marketplace day Amazon created the report. Use it as a day filter. Two connections can share this day, so it does not select one pull on its own.
- `report_id` (`TEXT`, required) — Amazon report id for this pull. Filter it with sp_connection_id and marketplace_id to select one pull. A later week uses a new id and keeps this one.
- `exported_at` (`DATE`, required) — Time DataDoe last wrote this row.
- `opportunity_key` (`TEXT`, required) — Synthetic row key for this snapshot. It is a hash of the brand, item name, category, and identifiers. A repeated product in the same pull gets a numeric suffix.
- `item_name` (`TEXT`, nullable)
- `brand` (`TEXT`, nullable)
- `category` (`TEXT`, nullable)
- `initial_b2b_buyer_industry` (`TEXT`, nullable) — Industry of the first customer who requested the product. Often empty.
- `initial_b2b_buyer_requested_date` (`DATE`, nullable) — Date of the customer request that showed the product may not be on Amazon. Empty when Amazon omits it or the value is not a date.
- `part_number` (`TEXT`, nullable) — Manufacturer part number.
- `ean` (`TEXT`, nullable) — European Article Number.
- `upc` (`TEXT`, nullable) — Universal Product Code.
- `model_number` (`TEXT`, nullable)
- `isbn` (`TEXT`, nullable) — International Standard Book Number.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
