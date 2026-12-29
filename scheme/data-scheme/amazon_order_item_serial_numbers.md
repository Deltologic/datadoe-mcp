# FBA order item serial numbers

- BigQuery table name: `amazon_order_item_serial_numbers`
- Available in: Seller Central
- Data scheme index: ../data-scheme.md

Serial values Amazon returned for Fulfillment by Amazon order lines. Each row is one order line. DataDoe keeps the latest list it has stored for that line. Values are stored as Amazon sent them. A missing row can mean collection is off, DataDoe has not collected it yet, or the request was dropped.

- Source type: `SELLER_CENTRAL`
- Source ID: `9b64c17ead24c679d8566bd9612e3e8c512e88f0658cbf6eff336a5c0b12af8b`
- Requires a date period: no
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=9b64c17ead24c679d8566bd9612e3e8c512e88f0658cbf6eff336a5c0b12af8b

## Fetch periods

- `INITIAL` (729 days)
- `RECURRING_DAILY` (30 days)

## Data availability

- `INTRADAY` — DataDoe collects serial numbers after Amazon marks the Fulfillment by Amazon (FBA) order as shipped. A request can stay queued for up to 14 days when the account is over its order limit. A missing row can mean the order has not shipped, collection is off, the request is still queued, or it was dropped.

## Columns (14)

- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `amazon_order_id` (`TEXT`, required)
- `amazon_order_item_id` (`TEXT`, required)
- `asin` (`TEXT`, nullable)
- `seller_sku` (`TEXT`, nullable)
- `serial_numbers` (`TEXT`, required) — Serial values Amazon returned for this line, stored as Amazon sent them.
- `source` (`TEXT`, required) — GET_ORDER for the live order fetch, or SEARCH_ORDERS for the initial load.
- `order_created_at` (`DATE`, nullable) — Time Amazon reports the order was created, in UTC.
- `observed_at` (`DATE`, required) — Amazon last update time when the live order fetch includes one. Otherwise, the time DataDoe stored the row, in UTC.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
