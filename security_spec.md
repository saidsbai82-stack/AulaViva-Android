# Security Specification — AulaViva Cloud Sync & Single-Use Google Access Codes

## Architectural Pattern
- **Admin-Gated Google Onboarding**: Every non-admin Google user must create an `/accessRequests/{userId}` record (`status: "pending"`) and redeem a single-use, UID-bound passcode hashed in `/accessCodes/{userId}` before `/users/{userId}` can be created, read, or updated.
- **PII & Code Hash Isolation**:
  - Students can read ONLY their own `/accessRequests/{userId}` status document (which contains no passcode or hash).
  - Students can NEVER read or list `/accessCodes/{userId}` (strictly `isAdmin()` only, where `request.auth.token.email == 'learnwithbrotes@gmail.com' && request.auth.token.email_verified == true`).
- **Atomic Single-Use Redemption**:
  - Redemption requires an atomic Firestore `writeBatch` touching both `/accessCodes/{userId}` and `/accessRequests/{userId}`, verified via `getAfter(...)`, `existing().used == false`, `incoming().used == true`, and `hashing.sha256((userId + ':' + incoming().submittedCode).toUtf8()).toHexString().lower() == existing().codeHash`.

## Collection Access Matrix & Invariants
1. `/accessRequests/{userId}`
   - **Get**: `isAdmin() || isOwner(userId)`
   - **List**: `isAdmin()` only
   - **Create**: `isOwner(userId)` + `isEmailVerified()` + `status == 'pending'` + `uid == userId` + `email == request.auth.token.email` + server timestamps.
   - **Update**:
     - `isAdmin()`: may issue/approve/revoke status (`affectedKeys` strictly restricted).
     - `isOwner(userId)`: may transition `code_issued -> approved` ONLY when `/accessCodes/{userId}` transitions `used: false -> true` in the same batch (`getAfter`), OR refresh profile metadata while `pending`.
   - **Delete**: `isAdmin() || isOwner(userId)` (verified email).

2. `/accessCodes/{userId}`
   - **Read (get/list)**: `isAdmin()` ONLY.
   - **Create**: `isAdmin()` ONLY (`used == false`, 64-char hex SHA-256 `codeHash`).
   - **Update**:
     - `isAdmin()`: may re-issue a fresh unused hash (`used == false`).
     - `isOwner(userId)`: ONLY single-use redemption (`existing().used == false`, `incoming().used == true`, SHA-256 `(uid + ':' + submittedCode)` matches `existing().codeHash`, atomic `getAfter` verifies `/accessRequests/{userId}.status == 'approved'`).
   - **Delete**: `isAdmin() || isOwner(userId)` (verified email).

3. `/users/{userId}` (+ `productionSubmissions` + `videoAnalyses`)
   - **Read/Create/Update**: `isOwner(userId)` AND `isEmailVerified()` AND `isApprovedUser(userId)` (`isAdmin()` or `/accessRequests/{userId}.status == 'approved'`).
   - **Delete**: `isOwner(userId)` AND `isEmailVerified()`.

## Dirty Dozen Attack Checks
- Unapproved Google user reading/creating `/users/{uid}` directly: blocked by `isApprovedUser(userId)`.
- Student self-setting `status: "approved"` on `/accessRequests/{uid}`: blocked on `create` (`status == 'pending'`) and `update` (requires `existing().status == 'code_issued'` AND `getAfter` on `/accessCodes/{uid}.used == true`).
- Student reading `codeHash` from `/accessCodes/{uid}`: blocked (`allow get, list: if isAdmin()`).
- Code reuse after first login (`used == true`): blocked by `existing().used == false`.
- Cross-account code sharing (User B using User A's code): blocked because `codeHash` binds `userId + ':' + code` and document ID is `request.auth.uid`.
- Unverified admin email spoof: blocked by `isEmailVerified()`.
