# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.0](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: UNKNOWN — initial installation; no substantive session ownership was verified.
- Integration owner / session ID: unassigned; prior sessions may exist.
- Environment: unconfirmed.
- Previous public main before upgrade: `b2ab11d51b9024b8c0a3b2d93df4c99e4c6a69f7` (historical; refresh).
- Active assignment and branch/workspace: none claimed by this installation.
- Latest durable research checkpoint: current HANDOFF on public main; read in full.
- Pending operations from previous sessions: unknown; reconcile before claiming.
- Last event: v2.0 documentation installation, 1 December 2026.
- Next action: confirm previous session ended or was stopped, reconcile any pending operations, then claim highest-value authorized work.
- Current scope: evidence-only Xian P0, subject to current mandate and full HANDOFF. Private repo exactly three ordered metadata GETs for substantive initialization; discard tree. No private content access.
- Legacy research integration: blocked pending separate explicit access and confidentiality authorization.
- No research, implementation or testing performed by this installation.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write; never take over on time alone.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
