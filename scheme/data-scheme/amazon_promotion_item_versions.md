# Promotion item versions

- BigQuery table name: `amazon_promotion_item_versions`
- Available in: Seller Central
- Data scheme index: ../data-scheme.md

ASIN and SKU lists for each selection revision, from the release of this table onward. One list can belong to several promotion versions that share selection_id and selection_revision_id. Join amazon_promotion_versions on seller_or_vendor_id, marketplace_id, promotion_id, selection_id, and selection_revision_id. This table does not repeat the list once for each promotion version. No rows means the list has not been fetched yet, or the selection was empty. list_complete is false while a fetch or its export is unfinished. The products already in this table can already be every product Amazon returned, including when the last page is empty and has not arrived. False does not mean a product is missing. list_complete is true for a confirmed Amazon fetch only when every product that fetch returned is in this table. A completed release copy can also be true. That copy is taken from the current item rows and is not a new Amazon fetch. It can still include an ASIN that the current items table kept after Amazon removed it. Lists from before this release are not available.

- Source type: `SELLER_CENTRAL`
- Source ID: `2d74b25fdc9990be1d4594fe2ad0c1dcd7e0f9cabfce162def86e402a890713f`
- Requires a date period: yes
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=2d74b25fdc9990be1d4594fe2ad0c1dcd7e0f9cabfce162def86e402a890713f

## Fetch periods

- `CONTINUOUS`

## Columns (28)

- `date` (`DATE`, required, BigQuery only) — Marketplace day stored with the fetched item. This is not the order day. Available in BigQuery. — available in BigQuery only — cannot be requested in exports / MCP `exports_create`
- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `promotion_id` (`TEXT`, required)
- `asin` (`TEXT`, required)
- `sku` (`TEXT`, required)
- `benefit_type` (`TEXT`, nullable)
- `benefit_discount_type` (`TEXT`, nullable)
- `benefit_percent_off` (`NUMBER`, nullable) — Percent points off list price when the discount type is a percent. Not a 0–1 fraction. Unused when the discount is a currency amount.
- `benefit_amount_off` (`NUMBER`, nullable)
- `benefit_discount_currency` (`TEXT`, nullable)
- `benefit_fixed_price` (`NUMBER`, nullable)
- `benefit_fixed_price_currency` (`TEXT`, nullable)
- `benefit_per_customer_uses` (`NUMBER`, nullable)
- `budget_type` (`TEXT`, nullable)
- `budget_value` (`NUMBER`, nullable)
- `budget_currency` (`TEXT`, nullable)
- `issues` (`JSON`, nullable) — Same as JSON payload from Amazon SP-API.
- `last_synced_at` (`DATE`, required) — When DataDoe last saved this row from Amazon. DataDoe sets it on every save, even when no other value changed.
- `selection_id` (`TEXT`, required) — Selection this ASIN list belongs to.
- `selection_revision_id` (`NUMBER`, required) — Revision of that selection. Several promotion versions can share one revision.
- `list_complete` (`LOGIC`, required) — True when a confirmed Amazon fetch has every returned product in this table. Also true for a completed release copy taken from the current item rows. That copy is not a new Amazon fetch. False while the fetch or its export is unfinished. The rows already stored can already include every returned product, so false does not mean a product is missing. A returned product stays in the list when a later copy stores the same ASIN and SKU. A completed release copy can still include an ASIN that Amazon had already removed.
- `first_seen_at` (`DATE`, required) — Time DataDoe first stored this ASIN on this revision.
- `version_source` (`TEXT`, required) — poll when a fetch stored the list. seed when the first list was copied from the current items at release.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
