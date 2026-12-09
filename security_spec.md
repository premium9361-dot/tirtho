# Security Specification — Versee Tirtho Support Platform

## 1. Data Invariants
1. **PII Isolation**: Customer `support_requests` and `callback_requests` contain PII (`fullName`, `contactNumber`, `country`). Public visitors may ONLY create new requests; they can NEVER `get`, `list`, `update`, or `delete` any existing request.
2. **Initial State Integrity**: On creation, `status` MUST equal `'New'` and `internalNotes` MUST equal `""`. Visitors cannot pre-set a status like `'Resolved'` or inject internal notes.
3. **Strict Schema Enforcement**: Every write must pass `hasAll` and `hasOnly` key checks, strict string length boundaries, and allowlists so shadow fields (e.g., `isAdmin`, `priorityOverride`) are rejected.
4. **Immutable Audit Fields**: `requestId`/`callbackId`, `createdAt`, and customer submission fields cannot be altered after creation; `createdAt` and `updatedAt` must equal `request.time`.
5. **Verified Admin RBAC**: Only authenticated administrators with `request.auth.token.email_verified == true` (verified either in `/admins/{uid}` or the bootstrapped admin email) can read/update customer requests or create/update/delete `/managed_platforms`, `/managed_faqs`, and `/site_settings`.
6. **Public Catalog Read Separation**: `/managed_platforms`, `/managed_faqs`, and `/site_settings` contain zero PII and allow public `get`/`list` only for catalog rendering while blocking all non-admin writes.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Public Read Scraping**: Unauthenticated or non-admin `get` or `list` on `/support_requests` or `/callback_requests`.
2. **Shadow Field Injection**: Creating `/support_requests/VT-TEST01` with extra `isAdmin: true` or `verified: true`.
3. **Initial Status Bypass**: Creating `/support_requests/VT-TEST02` with `status: 'Resolved'`.
4. **Internal Notes Injection**: Creating `/support_requests/VT-TEST03` with `internalNotes: 'Approved by system'`.
5. **Fake Timestamp Spoofing**: Creating any request or catalog item with a non-server `createdAt` / `updatedAt`.
6. **ID Poisoning**: Creating `/support_requests/../../admins/hacker` or a 500-character document ID.
7. **Denial of Wallet Payload**: Submitting a `problemDescription` > 4,000 characters or `problems` array > 40 elements.
8. **Invalid Platform Length**: Submitting `platform` shorter than 2 characters or over 60 characters.
9. **Non-Admin Catalog Tamper**: Non-admin user attempting `create`, `update`, or `delete` on `/managed_platforms/{id}`, `/managed_faqs/{id}`, or `/site_settings/contact`.
10. **Unverified Admin Email Spoof**: Signed-in user whose `email_verified` is `false` attempting admin operations.
11. **Admin Self-Promotion**: Signed-in non-admin user attempting `create` on `/admins/{theirUid}` with `role: 'admin'`.
12. **Admin Immutable Field Tamper**: Overwriting `createdAt` or `requestId` during a support request update.
