# Isolated deployment preparation

Status: preparation only. The existing Pages build and backend are not changed.

## Deployment gates

- Use independent staging and production resources: deployment, authentication project, service identity, database spreadsheet, private document folder, and backups.
- Staging uses synthetic data only. Never copy production records to staging.
- Production resources must be owned and controlled by the authorized organization (prefer a managed shared drive when available). Do not grant personal accounts access to operational records by default.
- Verify organizational approval and ownership before provisioning. Keep both environment configurations on the server; never commit private IDs, administrator identities, credentials, tokens, or customer records to this public repository.
- Verify Google identity server-side, enforce active user and scope checks, and use a single authorized super administrator per environment. Do not infer authorization from the email domain alone.
- Use explicit environment configuration and fail closed if it is missing or inconsistent. Separate cache keys, transaction queues, logs, and backup locations. Never fall back to the other environment.
- Require MFA for administrators, audit access changes, and confirm all operational resource permissions before launch.
- Maintain zero additional subscription cost where existing capacity permits. Do not enable billing or paid services without approval.
- Preserve the current app and source design. Do not deploy or migrate until functional, cross-environment access, security, and recovery tests pass.

## Blockers

This repository currently contains a compiled Pages deployment, not the original application source and backend. Integration requires the original source and authenticated access to the authorized production environment. No migration, configuration change, or deployment is implied by this preparation branch.
