# Amazon SAT Report

- BigQuery table name: `amazon_sat_report`
- Available in: Seller Central
- Data scheme index: ../data-scheme.md

Use this table to reconcile Seller Central Business Reports by child ASIN and report date. Each seller and marketplace has one row per child ASIN, parent ASIN and date. If a child appears under several parents, sum sales and sessions across those rows. Amazon can revise these values. Use Profit by SKU & Date or Profit by Date for general sales, traffic and profitability.

- Source type: `SELLER_CENTRAL`
- Source ID: `b5c98456cd92ae7ef31e8e7b081ccd0dd332319ca9dc99b96b186cbd6fa1b64b`
- Requires a date period: yes
- Contains PII: no
- Premium table: yes
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=b5c98456cd92ae7ef31e8e7b081ccd0dd332319ca9dc99b96b186cbd6fa1b64b

## Fetch periods

- `INITIAL` (35 days)
- `RECURRING_DAILY` (5 days)
- `RECURRING_MONTHLY` (30 days, shifted by 5 days)

## Data availability

- `INTRADAY` — DataDoe requests the previous five report days at 10am and retries the previous day at 1pm and 4pm in the marketplace time zone. Every 15 days, DataDoe requests revisions for report dates 6 to 35 days ago. Availability depends on when Amazon publishes the report.

## Search aliases

- seller central business report
- seller central business reports

## Columns (64)

- `date` (`DATE`, required) — Amazon report date.
- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, nullable) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, nullable) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `child_asin` (`TEXT`, required)
- `parent_asin` (`TEXT`, nullable)
- `product_name` (`TEXT`, nullable)
- `amazon_sat_report_buybox_percentage` (`NUMBER`, nullable) — Amazon-reported share of page views with the Featured Offer (Buy Box).
- `amazon_sat_report_buybox_percentage_b2b` (`NUMBER`, nullable) — Amazon Business Featured Offer percentage.
- `amazon_sat_report_units_session_percentage` (`NUMBER`, nullable) — Amazon-reported units ordered as a percentage of sessions. Can exceed 100%.
- `amazon_sat_report_page_views` (`NUMBER`, nullable) — Page views.
- `amazon_sat_report_page_views_b2b` (`NUMBER`, nullable) — Amazon Business page views.
- `amazon_sat_report_browser_page_views` (`NUMBER`, nullable) — Browser page views.
- `amazon_sat_report_mobile_session` (`NUMBER`, nullable) — Mobile app sessions.
- `amazon_sat_report_mobile_page_views` (`NUMBER`, nullable) — Mobile app page views.
- `amazon_sat_report_session` (`NUMBER`, nullable) — Sessions.
- `amazon_sat_report_sessions_b2b` (`NUMBER`, nullable) — Amazon Business sessions.
- `amazon_sat_report_browser_session` (`NUMBER`, nullable) — Browser sessions.
- `amazon_sat_report_total_sales` (`NUMBER`, nullable) — Ordered product sales amount. Includes Amazon Business sales.
- `amazon_sat_report_total_units` (`NUMBER`, nullable) — Units ordered. Includes Amazon Business units.
- `amazon_sat_report_total_units_b2b` (`NUMBER`, nullable) — Amazon Business units ordered.
- `amazon_sat_report_total_orders` (`NUMBER`, nullable) — Order items. Includes Amazon Business order items.
- `amazon_sat_report_shipped_product_sales` (`NUMBER`, nullable) — Shipped product sales amount.
- `amazon_sat_report_shipped_product_sales_b2b` (`NUMBER`, nullable) — Amazon Business shipped product sales amount.
- `amazon_sat_report_units_shipped` (`NUMBER`, nullable) — Units shipped.
- `amazon_sat_report_units_shipped_b2b` (`NUMBER`, nullable) — Amazon Business units shipped.
- `amazon_sat_report_orders_shipped` (`NUMBER`, nullable) — Orders shipped.
- `amazon_sat_report_orders_shipped_b2b` (`NUMBER`, nullable) — Amazon Business orders shipped.
- `amazon_sat_report_units_refunded` (`NUMBER`, nullable) — Units refunded, attributed to the report date.
- `amazon_sat_report_units_refunded_b2b` (`NUMBER`, nullable) — Amazon Business units refunded, attributed to the report date.
- `amazon_sat_report_refund_rate` (`NUMBER`, nullable) — Amazon-reported refund rate for the report date.
- `amazon_sat_report_refund_rate_b2b` (`NUMBER`, nullable) — Amazon-reported Business refund rate for the report date.
- `amazon_sat_report_total_sales_b2b` (`NUMBER`, nullable) — Amazon Business ordered product sales amount.
- `amazon_sat_report_total_orders_b2b` (`NUMBER`, nullable) — Amazon Business order items.
- `amazon_sat_report_total_sales_currency` (`TEXT`, nullable) — Currency of ordered product sales.
- `amazon_sat_report_total_sales_b2b_currency` (`TEXT`, nullable) — Currency of Amazon Business ordered product sales.
- `amazon_sat_report_shipped_product_sales_currency` (`TEXT`, nullable) — Currency of shipped product sales.
- `amazon_sat_report_shipped_product_sales_b2b_currency` (`TEXT`, nullable) — Currency of Amazon Business shipped product sales.
- `amazon_sat_report_browser_session_b2b` (`NUMBER`, nullable) — Amazon Business browser sessions.
- `amazon_sat_report_mobile_session_b2b` (`NUMBER`, nullable) — Amazon Business mobile app sessions.
- `amazon_sat_report_browser_page_views_b2b` (`NUMBER`, nullable) — Amazon Business browser page views.
- `amazon_sat_report_mobile_page_views_b2b` (`NUMBER`, nullable) — Amazon Business mobile app page views.
- `amazon_sat_report_browser_session_percentage` (`NUMBER`, nullable) — Browser session percentage.
- `amazon_sat_report_browser_session_percentage_b2b` (`NUMBER`, nullable) — Amazon Business browser session percentage.
- `amazon_sat_report_mobile_session_percentage` (`NUMBER`, nullable) — Mobile app session percentage.
- `amazon_sat_report_mobile_session_percentage_b2b` (`NUMBER`, nullable) — Amazon Business mobile app session percentage.
- `amazon_sat_report_session_percentage` (`NUMBER`, nullable) — Session percentage.
- `amazon_sat_report_session_percentage_b2b` (`NUMBER`, nullable) — Amazon Business session percentage.
- `amazon_sat_report_browser_page_views_percentage` (`NUMBER`, nullable) — Browser page view percentage.
- `amazon_sat_report_browser_page_views_percentage_b2b` (`NUMBER`, nullable) — Amazon Business browser page view percentage.
- `amazon_sat_report_mobile_page_views_percentage` (`NUMBER`, nullable) — Mobile app page view percentage.
- `amazon_sat_report_mobile_page_views_percentage_b2b` (`NUMBER`, nullable) — Amazon Business mobile app page view percentage.
- `amazon_sat_report_page_views_percentage` (`NUMBER`, nullable) — Page view percentage.
- `amazon_sat_report_page_views_percentage_b2b` (`NUMBER`, nullable) — Amazon Business page view percentage.
- `amazon_sat_report_units_session_percentage_b2b` (`NUMBER`, nullable) — Amazon-reported Business units ordered as a percentage of Business sessions. Can exceed 100%.
- `cogs_item_value` (`NUMBER`, nullable) — Unit item cost for the child ASIN on the report date.
- `cogs_shipping_value` (`NUMBER`, nullable) — Unit shipping cost for the child ASIN on the report date.
- `cogs_total_value` (`NUMBER`, nullable) — Unit item cost plus unit shipping cost, multiplied by amazon_sat_report_total_units.
- `cogs_present` (`LOGIC`, required) — True when an uploaded COGS record applies to this row.
- `cogs_currency` (`TEXT`, nullable) — Currency code for COGS.
- `item_supplier_name` (`TEXT`, nullable) — Supplier name for the item COGS, if provided in COGS upload.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
