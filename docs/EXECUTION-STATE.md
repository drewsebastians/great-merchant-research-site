# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.0](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: ACTIVE — prior session confirmed ended/stopped by the user; current public state reconciled before claim.
- Integration owner / session ID: Codex laptop / laptop-20261201010704-a22f16.
- Environment: Windows laptop running Codex desktop; user has reserved the desktop for active work and screen presentation. Computer-use/UI automation is prohibited for this session.
- Previous public main before claim: `6d530850a93915cf0b3091d2357e538852f073c3`.
- Active assignment and branch/workspace: public evidence-only Xian P0 research and authorized protocol maintenance; repository main. No code, test, game, or production changes.
- Latest durable research checkpoint: full current HANDOFF on public main, read in prior initialization; current checkpoint commit `6d530850a93915cf0b3091d2357e538852f073c3`.
- Pending operations from previous sessions: none indicated after reconciliation. Latest repository-wide Pages run #171 completed successfully on main at the same SHA; no open PRs or issues were reported; no incomplete operation is recorded in HANDOFF. Dedicated Pages/deployment API endpoints and production observation were inaccessible through available tools and remain unverified.
- Previous owner stop confirmation / reconciliation: user confirmed previous session “Ended or stopped”; refreshed main and current state; reconciled latest successful Actions run, no open PR/issues, and HANDOFF/current state.
- Last event: ownership claimed for this laptop session on 1 December 2026.
- Next action: update the master protocol with the user's desktop-use restriction, then continue permitted public Xian research and checkpoint.
- Current scope: evidence-only Xian P0, subject to full HANDOFF and safeguards. Private repository remains limited to its exact three-request metadata-only sequence; no private content access. Do not use computer-use/UI automation while Codex desktop is running.
- Legacy research integration: blocked pending separate explicit access and confidentiality authorization.
- No implementation, tests, or production actions authorized or performed.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write; never take over on time alone.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
