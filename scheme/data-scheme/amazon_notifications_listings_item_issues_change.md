# Listings Item Issues Change Notifications

- BigQuery table name: `amazon_notifications_listings_item_issues_change`
- Available in: Seller Central, Vendor Central
- Data scheme index: ../data-scheme.md

This table exists in 2 source types. Each section below describes one of them.

## Seller Central

Near real-time Amazon SP-API LISTINGS_ITEM_ISSUES_CHANGE notifications when listing issues are created, fixed, or updated. Payload version 2023-12-13 includes the issues Amazon sent, their locale, and whether that list is complete. Each notification is one row. Notifications sent before those fields existed stay in the table, and the new columns are null. Sellers and vendors can receive this notification.

- Source type: `SELLER_CENTRAL`
- Source ID: `f6118edb9e783fab664f796adc86a2f52f937aa6977555c488f8581af5f63385`
- Requires a date period: no
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=SELLER_CENTRAL&table=f6118edb9e783fab664f796adc86a2f52f937aa6977555c488f8581af5f63385

### Fetch periods

- `CONTINUOUS`

### Data availability

- `REAL_TIME` — SP-API notifications are available within about 2 hours after Amazon publishes them.

### Columns (16)

- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `sp_api_notification_id` (`TEXT`, required) — Amazon SP-API notification identifier.
- `sp_api_notification_type` (`TEXT`, required) — Notification type. Expected value: LISTINGS_ITEM_ISSUES_CHANGE.
- `event_time` (`DATE`, required) — Time when Amazon published the notification (ISO-8601 / UTC).
- `notification_metadata` (`JSON`, required) — Amazon SP-API notification metadata payload.
- `payload` (`JSON`, required) — Raw SP-API notification payload.
- `issues` (`JSON`, nullable) — Issues Amazon included in this notification, in the order Amazon sent them. Each issue keeps the fields Amazon sent, including code, message, severity, attribute names, categories, and enforcement details. An empty array means Amazon included no issues. Null when the payload has no Issues field.
- `locale` (`TEXT`, nullable) — Locale of the issue messages, such as en_US. Amazon sends this with the issue text. It can differ from the marketplace language. Null when Amazon omits Locale.
- `issues_coverage` (`TEXT`, nullable) — COMPLETE means Issues contains every listing issue Amazon associated with the item. PARTIAL means Amazon left some issues out of Issues. Other values are kept as Amazon sends them. Null when the payload has no IssuesCoverage field. A later listings lookup returns the listing's current issues and cannot rebuild this notification. For PARTIAL coverage, request the current issues with GET /listings/2021-08-01/items/{sellerId}/{sku}?marketplaceIds={marketplaceIds}&includedData=issues. DataDoe does not make that call for this notification and does not replace the stored payload.
- `total_issue_count` (`NUMBER`, nullable) — Count of listing issues Amazon associated with the item when it sent the notification, including issues left out of Issues. Zero is a real count. Null when the field is missing or is not an integer.
- `included_issue_count` (`NUMBER`, nullable) — Count of listing issues Amazon included in Issues. Zero is a real count. Null when the field is missing or is not an integer.

## Vendor Central

Near real-time Amazon SP-API LISTINGS_ITEM_ISSUES_CHANGE notifications when listing issues are created, fixed, or updated. Payload version 2023-12-13 includes the issues Amazon sent, their locale, and whether that list is complete. Each notification is one row. Notifications sent before those fields existed stay in the table, and the new columns are null. Sellers and vendors can receive this notification.

- Source type: `VENDOR_CENTRAL`
- Source ID: `f6118edb9e783fab664f796adc86a2f52f937aa6977555c488f8581af5f63385`
- Requires a date period: no
- Contains PII: no
- Premium table: no
- User-managed: no
- Default dataset: no
- Rows count towards billing: yes
- High volume: no
- Hub: https://www.datadoe.com/hub/data-scheme?source=VENDOR_CENTRAL&table=f6118edb9e783fab664f796adc86a2f52f937aa6977555c488f8581af5f63385

### Fetch periods

- `CONTINUOUS`

### Data availability

- `REAL_TIME` — SP-API notifications are available within about 2 hours after Amazon publishes them.

### Columns (16)

- `marketplace_id` (`TEXT`, required) — Amazon provided ID that represents a specific country where the Seller or Vendor operates.
- `marketplace_country_code` (`TEXT`, required) — ISO country code for the Amazon marketplace.
- `marketplace_country_name` (`TEXT`, required) — Human-readable country name for the marketplace (derived from marketplace_id).
- `seller_or_vendor_id` (`TEXT`, required) — DataDoe account identifier used by MCP/API calls (sellers_and_vendors_list, exports). Not unique in amazon_sellers_and_vendors_context when one account has multiple connection contexts — join that table on connection_context_id instead.
- `seller_or_vendor_name` (`TEXT`, required) — DataDoe connection context display name for the seller or vendor.
- `marketplace_seller_id` (`TEXT`, nullable) — Amazon Seller Central seller ID from the connection (connection_seller_id). Null when the connection has no seller ID.
- `sp_api_notification_id` (`TEXT`, required) — Amazon SP-API notification identifier.
- `sp_api_notification_type` (`TEXT`, required) — Notification type. Expected value: LISTINGS_ITEM_ISSUES_CHANGE.
- `event_time` (`DATE`, required) — Time when Amazon published the notification (ISO-8601 / UTC).
- `notification_metadata` (`JSON`, required) — Amazon SP-API notification metadata payload.
- `payload` (`JSON`, required) — Raw SP-API notification payload.
- `issues` (`JSON`, nullable) — Issues Amazon included in this notification, in the order Amazon sent them. Each issue keeps the fields Amazon sent, including code, message, severity, attribute names, categories, and enforcement details. An empty array means Amazon included no issues. Null when the payload has no Issues field.
- `locale` (`TEXT`, nullable) — Locale of the issue messages, such as en_US. Amazon sends this with the issue text. It can differ from the marketplace language. Null when Amazon omits Locale.
- `issues_coverage` (`TEXT`, nullable) — COMPLETE means Issues contains every listing issue Amazon associated with the item. PARTIAL means Amazon left some issues out of Issues. Other values are kept as Amazon sends them. Null when the payload has no IssuesCoverage field. A later listings lookup returns the listing's current issues and cannot rebuild this notification. For PARTIAL coverage, request the current issues with GET /listings/2021-08-01/items/{sellerId}/{sku}?marketplaceIds={marketplaceIds}&includedData=issues. DataDoe does not make that call for this notification and does not replace the stored payload.
- `total_issue_count` (`NUMBER`, nullable) — Count of listing issues Amazon associated with the item when it sent the notification, including issues left out of Issues. Zero is a real count. Null when the field is missing or is not an integer.
- `included_issue_count` (`NUMBER`, nullable) — Count of listing issues Amazon included in Issues. Zero is a real count. Null when the field is missing or is not an integer.

---

Query live via DataDoe MCP `exports_source_get` (connected accounts only), or request rows with `exports_create`.
