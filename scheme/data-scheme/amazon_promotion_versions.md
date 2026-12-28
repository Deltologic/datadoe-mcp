# Promotion versions

- BigQuery table name: `amazon_promotion_versions`
- Available in: Seller Central
- Data scheme index: ../data-scheme.md

Saved promotion configurations from the release of this table onward. DataDoe adds a row when the discount, schedule, budget, fee, or selection changes, including a return to an earlier configuration. A repeated read of the same configuration does not add a row. Status is the status first stored for that version. A later status-only change does not add a row. Use start_date and end_date to see whether the promotion was scheduled. Versions are ordered by first_seen_at, the time DataDoe stored each one. valid_from is version_updated_at when that Amazon update time is later than every earlier start. When Amazon repeats an update time, or a later update time is not after the previous start, valid_from is first_seen_at and valid_from_is_observed_time is true. If that stored time is still not later, valid_from stays at the previous start so the periods do not overlap. valid_to is the next version's valid_from. It is empty for the latest version. Configurations from before this release are not available. promotion_ids on amazon_order_items_with_cogs is raw text and can contain several labels. It is not a verified match to promotion_id or tracking_id. amazon_order_id and child_asin do not select one promotion. The purchase period does not show that an order line used the promotion. Identify the order line and the promotion first. Then read the discount for that line only: SELECT o.amazon_order_id, o.amazon_order_item_id, v.promotion_id, v.benefit_percent_off FROM amazon_order_items_with_cogs AS o JOIN amazon_promotion_versions AS v ON v.seller_or_vendor_id = o.seller_or_vendor_id AND v.marketplace_id = o.marketplace_id AND v.promotion_id = 'promotion id' WHERE o.amazon_order_id = 'order id' AND o.amazon_order_item_id = 'order item id' AND CAST(o.order_purchased_at_utc AS TIMESTAMP) >= v.valid_from AND (v.valid_to IS NULL OR CAST(o.order_purchased_at_utc AS TIMESTAMP) < v.valid_to). Replace promotion id, order id, and order item id with that known pair. A second order in the same period is not included. For the ASIN list, join amazon_promotion_item_versions on the same seller_or_vendor_id, marketplace_id, promotion_id, selection_id, and selection_revision_id. list_complete is false while a fetch or its export is unfinished. That does not mean a returned product is missing. It is true for a confirmed Amazon fetch only when every returned product is in the warehouse. A completed release copy can also be true. That copy comes from the current item rows, not from a new Amazon fetch.

- Source type: `SELLER_CENTRAL`
- Source ID: `97155a2618a4ebeb1e175adde607d307a3d2972df3953847ac6462737e689164`
- Requires a date period: yes
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=97155a2618a4ebeb1e175adde607d307a3d2972df3953847ac6462737e689164

## Fetch periods

- `CONTINUOUS`

## Columns (56)

- `date` (`DATE`, required, BigQuery only) — Marketplace day stored with the fetched promotion. This is not the order day and not valid_from. Available in BigQuery. — available in BigQuery only — cannot be requested in exports / MCP `exports_create`
- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `promotion_id` (`TEXT`, required)
- `tracking_id` (`TEXT`, nullable)
- `promotion_title` (`TEXT`, nullable)
- `promotion_type` (`TEXT`, nullable)
- `coupon_type` (`TEXT`, nullable)
- `status` (`TEXT`, nullable) — Status Amazon reported when this version was first stored. A later status change does not add a version.
- `start_date` (`DATE`, nullable)
- `end_date` (`DATE`, nullable)
- `event_id` (`TEXT`, nullable)
- `budget_type` (`TEXT`, nullable)
- `budget_value` (`NUMBER`, nullable)
- `budget_currency` (`TEXT`, nullable)
- `selection_id` (`TEXT`, nullable)
- `selection_revision_id` (`NUMBER`, nullable)
- `selection_type` (`TEXT`, nullable)
- `benefit_discount_type` (`TEXT`, nullable)
- `benefit_percent_off` (`NUMBER`, nullable) — Percent points off list price when the discount type is a percent. Not a 0–1 fraction. Unused when the discount is a currency amount.
- `benefit_amount_off` (`NUMBER`, nullable)
- `benefit_currency` (`TEXT`, nullable)
- `benefit_per_customer_uses` (`NUMBER`, nullable)
- `benefit_stacking` (`TEXT`, nullable)
- `benefit_quantity` (`NUMBER`, nullable)
- `purchase_req_quantity_type` (`TEXT`, nullable)
- `purchase_req_quantity` (`NUMBER`, nullable)
- `claim_code_type` (`TEXT`, nullable)
- `claim_code_value` (`TEXT`, nullable)
- `display_on_website` (`TEXT`, nullable)
- `upfront_fee_amount` (`NUMBER`, nullable)
- `upfront_fee_currency` (`TEXT`, nullable)
- `upfront_fee_frequency` (`TEXT`, nullable)
- `variable_fee_pct` (`NUMBER`, nullable)
- `variable_fee_cap_amount` (`NUMBER`, nullable)
- `variable_fee_cap_currency` (`TEXT`, nullable)
- `latest_revision_status` (`TEXT`, nullable)
- `created_date` (`DATE`, nullable)
- `last_updated_date` (`DATE`, nullable)
- `last_synced_at` (`DATE`, required) — When DataDoe last saved this row from Amazon. DataDoe sets it on every save, even when no other value changed.
- `issues` (`JSON`, nullable) — Same as JSON payload from Amazon SP-API.
- `customer_segments` (`JSON`, nullable) — Same as JSON payload from Amazon SP-API.
- `additional_tiers` (`JSON`, nullable) — Same as JSON payload from Amazon SP-API.
- `version_updated_at` (`DATE`, required) — last_updated_date when Amazon sent one, otherwise created_date. A promotion with neither date is not stored.
- `valid_from` (`DATE`, required) — Start of this configuration. Equals version_updated_at when Amazon's update time is later than every earlier start. Equals first_seen_at when Amazon repeats an update time or a later update time is not after the previous start. Stays at the previous start when that stored time is still not later, so the periods do not overlap.
- `valid_to` (`DATE`, nullable) — Start of the next stored configuration. Empty for the latest version. This start is never earlier than valid_from.
- `valid_from_is_observed_time` (`LOGIC`, required) — True when valid_from is first_seen_at because Amazon's update time was repeated or was not later than the previous start. False when valid_from is Amazon's update time or stays at the previous start.
- `is_current_version` (`LOGIC`, required) — True when this is the latest stored version.
- `version_number` (`NUMBER`, required) — 1 for the earliest stored version. Later versions count upward.
- `config_hash` (`TEXT`, required) — Identifier of the stored configuration. Status and issues are left out, so a status-only change keeps the same identifier.
- `first_seen_at` (`DATE`, required) — Time DataDoe first stored this version.
- `version_source` (`TEXT`, required) — poll when a fetch stored the version. seed when the first version was copied from the current promotion at release.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
