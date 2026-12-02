# Cross-environment execution state

Schema v2 — companion to [Master Operating Protocol v2.3](MASTER-OPERATING-PROTOCOL.md). Advisory coordination metadata, not a server lock or evidence ledger.

## Current coordination record

- State: ACTIVE — second bounded private inventory and article-catalog batch.
- Integration owner / session ID: `chatgpt-work-20261202-legacy-integration-02`.
- Environment: ChatGPT Work, connected repository-owner account, local execution tools, and private Library; no desktop UI automation.
- Starting public main: `0fba08b36149feeb13e0e7ea9f4e94ef9f98135a`.
- Work branch: `codex/work-20261202-legacy-integration-02`.
- Previous verified checkpoint: `0fba08b36149feeb13e0e7ea9f4e94ef9f98135a`; the prior session’s private reconciliation artifact was read back, and its public execution state was RELEASED.
- Assignment: produce a complete metadata-only manifest of accessible non-vault files and a canonical article registry; maintain the original private repository as read-only.
- Privacy boundary: no vault access; no private source text, IDs, claims, media, or detailed findings will be copied into public GitHub. New detailed records remain in the approved private destination.
- Workstream B: AUTHORIZED / ACTIVE — B1 inventory and B2 retrieval catalog.
- Workstream A: four public P0 gates open; 0 resolved. Workstream C: eligible public evidence-only gap research. Workstream D: planning only; game implementation, tests, and production/save actions remain blocked.
- Pending operations: none after the ownership claim is fast-forwarded and read back.
- Next action: generate and verify the private manifest and article catalog; checkpoint the result, reassess the remaining source-level audit, then release ownership with no pending operation.

## Update contract

On meaningful claim, checkpoint, release or recovery, record unique session ID, environment, actual authorized workstream and assignment, research hypothesis or acceptance outcome, starting main SHA, branch/workspace, latest verified checkpoint, pending operations, next task and previous release/reconciliation basis. Use ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN and non-force expected-base fast-forward writes; verify readback. Never take over on elapsed time or release with a possibly outstanding write. Preserve meaningful state-only exclusions in authorized durable route history before replacing a record. No secret/private data; see protocol sections 16–19, including 18.1.
