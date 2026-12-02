# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.1](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: ACTIVE — public-source investigation in progress; no external operation is pending.
- Integration owner / session ID: ChatGPT Work Mobile session `work-mobile-research-20261202-4f2c8a`.
- Previous owner / release basis: branch head `10bd24ae2f741bd3a962fba585d6e323ccaf0b55` was refreshed before claim. Its EXECUTION-STATE recorded `RELEASED` for `work-mobile-research-20261202-9d7a6c`, with no pending operation. Main head `41c2aba39fe5eb521ef7e4323dddb28f312012a6` and main EXECUTION-STATE also read `RELEASED` with no outstanding operation. No concurrent operation was indicated.
- Environment: ChatGPT Work Mobile using connected public GitHub and web-search tools. No desktop UI automation is used.
- Public main at claim: `41c2aba39fe5eb521ef7e4323dddb28f312012a6`.
- Authorized assignment: investigate only genuinely new independent public sources or newly accessible first-party routes for (1) image-specific capture/session provenance and a verified Indonesian build link for `syw0179.bmp`; (2) dated Indonesian-service and build provenance for KOCCA/WelCon artwork; (3) verified frames or continuous playback for the 19 May 2016 Urashima tutorial; and (4) primary evidence connecting Asta, 8ternals, and Astagames. Compare only with public Development Plan v5.1 and interface blueprint v1.
- Controlling reads: current public Master Operating Protocol v2.1; main and branch EXECUTION-STATE; complete branch HANDOFF blob `5a9ba2323cfaff417544996cc82f5ecca072a680`; public Development Plan v5.1 blob `c5659de43094404f8d2005d143f23822f79f1e2f`; public interface blueprint v1 blob `7b17bf8bc2ce6d7d2d5dc125c532843606c69018`.
- Workspace: isolated branch `codex/desktop-20261201054027UTCZ-research`, claimed from expected base `10bd24ae2f741bd3a962fba585d6e323ccaf0b55` with a non-force update. Main remains unchanged.
- Scope safeguards: preserve all HANDOFF exclusions and regional/server/client distinctions; do not infer absence from blocked, empty, or truncated results. Do not count the Fimela or Duniaku secondary mentions of 8ternals and Arcane Wars as P0 evidence. Do not treat the ClearWebStats snippet as verified identity proof. KotakGame's Arcane Wars page returned 403; its snippet is not evidence and the failure does not prove absence. Keep thegreatmerchant.com separate as Global-facing context.
- No desktop/browser UI automation, code, tests, production/save actions, private-repository requests or content, vault access, or source-media copying. Do not make a no-result HANDOFF commit; leave main unchanged. If qualifying evidence is found, update only the authorized evidence record with exact source, date, region/client, and limits, then verify exact readback. Otherwise release with a coordination-only EXECUTION-STATE update and exact readback.
- Latest verified checkpoint: branch head `10bd24ae2f741bd3a962fba585d6e323ccaf0b55`; HANDOFF blob `5a9ba2323cfaff417544996cc82f5ecca072a680`. The four P0 gates remain open pending this session's route screening.
- Pending operations: none.
- Next action: screen only newly accessible independent public routes for the four assigned gaps; recheck refs and ownership before any further shared write.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write; never take over on time alone.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
