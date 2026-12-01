# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.1](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: ACTIVE — previous session stop confirmed by the user; outstanding work reconciled before takeover.
- Integration owner / session ID: Codex laptop / laptop-20261201010704-a22f16.
- Environment: Windows laptop running Codex desktop. User is actively working and presenting; no local computer-use/UI automation is permitted.
- Starting public main before claim: `6d530850a93915cf0b3091d2357e538852f073c3`.
- Active assignment and branch/workspace: public evidence-only Xian P0 research and authorized protocol maintenance; repository main.
- Latest durable research checkpoint: HANDOFF remains unchanged at its last verified research checkpoint; no qualifying new evidence has been established in this session. Latest operational checkpoint: Master Operating Protocol v2.1, commit `7140dfe9b78197014ae240c925806bff8a0bd0b1`.
- Pending operations: none; all permitted writes have been verified. No code, test, production, or game-save operations.
- Previous owner stop confirmation / reconciliation: user confirmed prior session “Ended or stopped”; refreshed main and state, reconciled completed Pages Actions run #171, no open PRs/issues, and the current HANDOFF.
- Last event: v2.1 desktop-use restriction installed and verified on 1 December 2026.
- Next action: continue genuinely distinct public Xian evidence routes using non-UI tools; preserve all existing exclusions and the P0 gate.
- Current scope: evidence-only Xian P0 and other independently authorized Xian research. Do not use local computer-use/UI automation while Codex desktop is running. Private research repository content remains prohibited; the connected GitHub surface does not expose the exact three ordered metadata endpoints, so no private request was made.
- Legacy research integration: blocked pending separate explicit access and confidentiality authorization.
- No implementation, tests, or production actions performed.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write; never take over on time alone.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
