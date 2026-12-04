# Development Backlog

> Current verified release: PWA shell v26 with the coarse-pointer map-target release. Earlier candidate notes are historical; see the current release record at the end.

**Updated:** 4 December 2026
**Plan:** Development Plan v5.1 — Xian TGM Interface-Fidelity Reset
**Specification:** [TGM Interface Fidelity Blueprint](tgm-interface-blueprint-v1.md)

## Priority 0 — Xian/TGM interface fidelity reset

- [x] Inspect the current production screen and record the concrete interface mismatch.
- [x] Review the official TGM interface and shortcut guides.
- [x] Review the official battle-system guide and record its generic group/withdraw timing with an explicit Xian-version caveat.
- [x] Create rollback checkpoint before the fidelity reset.
- [x] Replace the generic V5.0 interface claim with the V5.1 blueprint and screen review.
- [x] Record dated official references and available Xian-specific screenshot/video leads with version limits.
- [x] Add the Xian-labelled stream published 22 May 2026 as a dated lead. Browser playback did not yield an inspectable frame and the capture build is unknown.
- [x] Compare available dated Xian window evidence with the official guide; correct the source labels. The 17 Jan 2016 article image is field/NPC context; the 26 Aug 2019 Repeat Loop image is a quest panel. Both capture dates and client patches are unknown.
- [x] Compare a usable Xian field-screen frame with the official guide; the 14 Jan 2017 tutorial screenshot shows the full client HUD. Its capture date and Xian client patch are unstated, so it is a historical comparator only.
- [x] Recheck the official interface and shortcut guides and visually re-open the dated 14 Jan 2017 tutorial article. The embedded frame is inspectable, but its capture/build date and Xian patch remain unknown; publication date is recorded separately.
- [x] Add an English/Indonesian System-window control guide grouped by field/town, shop and battlefield. It documents prototype on-screen actions and explicitly leaves Xian key mappings and timing unverified; advance the PWA shell to v21.
- [x] Record the macro screen-zone map for field, shop, battlefield and core windows; label Xian-specific geometry unresolved.
- [x] Replace the persistent web dashboard shell with a scene-first desktop client shell.
- [x] Add the persistent left character/mercenary portrait stack and upper-right minimap.
- [x] Add the compact bottom status/chat/menu/date HUD.
- [x] Open character, inventory, status, property, quest, community and system views as contextual client windows.
- [x] Create distinct field/town, shop and battlefield modes.
- [x] Add clickable Move, Attack, Hold, Stop, group-selection and Withdraw controls; keep source-game key mappings and timing unclaimed.
- [x] Reconnect recruitment, travel, trade, objective progress, results, recovery and local saving to the redesigned client.
- [x] Verify the deployed scene and context windows in the production browser after corrected Pages run 45767255947; save progression remains day 5 and 102 marks.
- [x] Compare the deployed screenshot with the dated Xian field frame and record visible differences, using only the broad layout as evidence.
- [x] Replace the flat vector Hearthcross town background with an independently generated 1199×675 illustration; add the JPEG to PWA app-shell cache v4. Commit `a38cbdb` deployed in Pages run 45788583206 and was checked in the live game.
- [x] Remove the separate project wordmark, reduce the utility strip from 40px to 28px and shorten the desktop lower HUD from 160px to 118px while preserving save/help/reset and scene location. Commit `b1b7b0e` is live.
- [x] Refine contextual windows with original corner bevels, a layered 32px title bar and no repeated project eyebrow. Commit `6bcd76e` was confirmed in the live quest window.
- [x] Fix transient notices that could persist across reloads or obscure the field on narrow screens; commit `f9e94a5` dismisses notices after 3.6 seconds and clears stale notices without changing saved journey progress.
- [x] Add original 1199×675 Mosswind Road and Amber Quarry encounter scenes and include them in PWA app-shell cache v5. Commit `1784c24` is live in Pages run 45795440090; both deployed image assets loaded in the browser.
- [x] Increase original contextual-window depth with stepped inset bevels, corner rivets and a doubled titlebar edge. Commit `23fa536` deployed in Pages run 45796646359; the shop window rendered and opened/closed in production without changing the saved journey.
- [x] Bump the service-worker app-shell cache from v5 to v6 so installed clients re-fetch the updated window styling. Commit `2a78f5c` deployed in Pages run 45797607295; the live game reloaded and the shop still opened/closed with the save at day 05 / 102 marks.
- [x] Replace the single modal scrim with layered, nonmodal contextual windows. Two desktop windows are shown side by side over the undimmed scene; clicking an exposed window brings it forward, and Escape closes only the front window. At the narrow breakpoint, the same stack keeps the active window in front for readability. Commits `6830d00` and `4e1e930` deployed successfully in Pages runs 45926424401 and 45926785566.
- [x] Bump the app-shell cache to v8 for the focus behavior. The live production check confirmed inventory/quest layering, focus, front-window close, shop mode and the preserved day 05 / 102-mark save.
- [x] Add an independently authored inset rail, center fasteners and midpoint fittings to the contextual-window frame; bump the app-shell cache to v9. Commit `aa86f74` deployed in Pages run 45944691666; the production browser showed inventory and quest together, verified focus and Escape behavior, and kept the save at day 05 / 102 marks.
- [x] Add an original campaign date derived from journey day and a separately labeled device-local clock; replace the misleading prototype `STAMINA` label with `RATIONS`; bump the app-shell cache to v10. Commit `4eb720f` deployed in Pages run 45946408400; production showed day 05 / 102 marks and no horizontal overflow at 1363 CSS pixels.
- [x] Correct the earlier reading of the 14 Jan 2017 screenshot: its two centered windows are side by side with a small gap, not overlapping. The overlap in `bc05a2c` was based on the mistaken interpretation and is superseded by `c32d9bf`. The app-module truncation incident was repaired in `eb007f6` from checkpoint `checkpoint/pre-overlap-window-layout-2026-11-27`; the local and remote Git blob hashes matched before repair.
- [x] Rework the desktop lower HUD into three broad zones and place the menu and compact date/time strip together at right. The earlier v14 production viewport measured 303/690/354px; those were prototype measurements and were superseded by the v15 1:2:1 grid below.
- [x] Place the two desktop contextual windows side by side with a small gap, matching only the visible 2017 screenshot arrangement. Pages run `45950316946` deployed the 432px windows with a 13px gap at 1363px; the canonical production URL confirmed it after the service-worker update cycle.
- [x] Bump the PWA app-shell cache from v11 to v14 for the revised lower HUD and window layout; Pages run `45950316946` succeeded. Live offline mode remains unverified.
- [x] Add an original engraved SVG titlebar detail, a shared height for paired desktop windows, and a 1:2:1 lower-HUD grid; bump the shell cache from v14 to v15. Commit `e7c7433` deployed in Pages run `45958274697`.
- [x] Verify the deployed v15 layout and basic interactions at 1363×936 CSS px. HUD zones measured 337/674/337px; Inventory/Quest windows measured 432×440px with a 13px gap. Focus and Escape closed only the front window; shop mode opened and returned to the field; the save remained day 05 / 102 marks with no transaction or progression action.
- [x] Verify the deployed 900px responsive breakpoint at 779 CSS pixels after run 45784931192; browser-zoom emulations at 779px, 681px and 340px show no visible horizontal scrolling. These checks do not replace physical-device testing.
- [x] Polish the 779px topbar: commit `ca683f0` hides the duplicate mode chip while retaining the full location title; verified in Pages run 45787017262.
- [x] Recheck 779px, 681px and 340px browser-width emulations after the compact utility/HUD pass. At 175%, 200% and 400% zoom, no horizontal scrolling appeared; at 340px the transient notice dismissed and the day 05 / 102-mark HUD remained visible. These checks do not replace physical-device testing.
- [ ] Verify on a physical narrow device and broaden keyboard/accessibility checks. Actual offline reload passed in isolated Chrome CI; managed-browser DevTools restriction was respected.
- [x] Shorten top/header chrome and lower HUD; use a darker double border and tighter title spacing for original contextual windows. Commit `05c2607` deployed in Pages run 45786650163.
- [x] Reorganize the quest window as an original route ledger with All/Open/Completed filters, contract selection, focused detail, step progress, milestone rows and a route-chart action. Commit `d87e94d` deployed in Pages run `45961499731`.
- [x] Preserve quest filter/control classes and `data-*` values while applying Indonesian UI text; add a regression check and bump the PWA shell from v16 to v17. Commit `38834b8` deployed in Pages run `45962041736`.
- [x] Verify deployed quest filtering and selection in production: All/Open/Completed filters, selected-contract detail updates, empty state, route-chart action, Escape close, shop return to field, and retained day 05 / 102-mark save. No transaction or progression was performed.
- [x] Compare the deployed route ledger and lower HUD with the dated 2019 quest-panel image and 2017 full-client screenshot. The production quest panel is now 880×580px (69%×75% of the 1271×772px client layer) with a 21px heading at 1363×936 CSS px. Its original list/detail hierarchy is more readable but still simpler and less ornate than the 2019 image; the 1:2:1 lower-HUD ratio remains unverified against Xian. Run `45965078349` deployed commit `11e1a04`; production filters, selection, empty state and route-map action passed, and the day 05 / 102-mark save remained intact.
- [x] Translate the official interface guide's portrait interaction into the original prototype: left-click opens Inventory in town; right-click selects that crew member and opens Status outside battle. Mark the selected member in Status and explain the pointer actions in localized labels. Treat this as generic guide-derived behavior, not as verified Xian-specific control semantics. Commit `840610e` advances the shell to v19.
- [x] Verify portrait right-click → selected Status and left-click → Inventory in production after Pages run `45976274699`. Day 05 / 102 marks remained visible; no game progression or economy action was performed. Regression coverage checks selection feedback and unchanged journey values.
- [x] Add an original expanded local route chart from the minimap, with route state, selectable unlocked destinations, a dialog focus trap, close controls and Escape dismissal with focus returned to the expand button. Viewing it leaves the saved journey unchanged. This is a generic adaptation informed by a Global Server update notice, not a verified Xian-specific behavior.
- [x] Bump the PWA shell from v19 to v20 and cover map rendering, focus containment, Escape dismissal, focus restoration and save preservation. The suite now passes 41/41 tests.
- [x] Verify Pages run `45979347526` in the production browser: the chart opens, both fictional route nodes render, Escape closes it, focus returns to the map button, and the visible save remains at day 05 / 102 marks.
- [x] Record the official [Update Notice 19/NOV/2026](https://www.thegreatmerchant.com/board/bbsPatch.gs?GSbid=18202&GSuid=148&page=1): posted 18 Nov 2026 for a Global Server update scheduled 19 Nov, Patch V34411, it says Escape closes the UI when the map is maximized. The notice identifies the Global Server, not Xian; do not call this Xian-specific evidence.
- [ ] Revisit the lower HUD and contextual-window comparison only when a newer or version-identifiable Xian screenshot/video frame is inspectable. Current reference captures and patches are unknown, so keep sizing and styling labeled as prototype choices.
- [ ] Seek a newer or version-identifiable Xian field/context-window frame. The 14 Jan 2017 image is inspectable but only the article publication date is known; the 22 May 2026 stream yielded no frame. Do not treat either as current-build evidence.

- [x] Prioritize an Inventory and Character Status context pass using existing local character, weapon and cargo data; keep selection presentation-only and save-compatible.
- [x] Validate paired desktop windows and narrow single-window behavior, English/Indonesian controls, saved journey and offline reload on an isolated candidate branch; run `46009842569` passed.
- [x] Promote implementation `be7ddd88e5b25fee9fdbbc9a7f63c29f21a53457`, deploy PWA shell v24 and inspect live production Inventory and Status windows; Pages run `46010209631` succeeded.

## Retained V5.0 playable work

These tasks remain complete as original prototype functionality. Their completion does not satisfy the new fidelity gate.

- [x] Build a dependency-free web architecture, local save/migration, installable PWA shell and original SVG assets.
- [x] Implement town/travel, recruitment, trading, inventory, quest journal, recovery and two-route gameplay.
- [x] Add original equipment, workbench recipe, settlement ledger, interface localization and accessible onboarding.
- [x] Verify the current turn-based encounters and other core flows with tests and production smoke checks.
- [x] Preserve rollback checkpoints for the existing game state.

## Deferred or evidence-gated

- [ ] Exact Xian client version-specific formulas, prices, values, drop rates, map gates and skill details.
- [ ] Exact Xian key bindings, click/drag selection gestures, battle timing and window sizing until verified. The general official guide says Ctrl+number assigns battle groups and Esc → Withdraw can incur an XP loss during the first 20 seconds, but it does not identify Xian or a client patch.
- [ ] Physical-phone interaction and Windows Edge install/offline checks after the redesigned shell is deployed.
- [ ] Any use of third-party assets, client files, screenshots, music, maps or copied guide text.

## Verification recorded this update

- [x] Before the window refinement, confirm `checkpoint/pre-window-refinement-2026-11-27` at `1cf7dc454bb82c994914b68f78657df721f9edf7`; research main remains `f52446e6a8f25a9cff4fe15a21e63b976df85317`, and its encrypted-vault blob remains `748f8863212c1a2911c53569e7c934293c5e4205`. The research repository was read-only.
- [x] Before the quest-journal code change, create and verify `checkpoint/pre-quest-journal-refinement-2026-11-27` at remote head `71fbfc999115f9cb661629ce44fc9278277a1de9`.
- [x] Before the quest-window scale pass, verify rollback checkpoint `checkpoint/pre-quest-window-scale-pass-2026-11-27` at remote head `096e1f9f8564419a3c2b75a553823cbd55d0d0d7`.
- [x] Before the portrait context action, verify rollback checkpoint `checkpoint/pre-portrait-context-status-2026-11-27` at remote head `6fc1695cb2a92aeed74fa37ef223c9a3a40dbf1d`.
- [x] Confirm both branches contain implementation commit `38834b8df1f19d80bd22f5ff3bcec8c5addfbda4`; Pages run `45962041736` succeeded for that game build.
- [x] Publish the synced status, backlog, handoff, development plan, blueprint and fidelity review to both branches; documentation commit `84e8851` deployed successfully in Pages run `45963240569`.
- [x] `node --check` on game modules; commit `e7c7433` passes 39/39 tests.
- [x] 39/39 Node tests, including three-zone HUD/window layout assertions, transient notice expiry, the playable loop, withdrawal and save/PWA behavior.
- [x] Game content validator and `git diff --check` before the `e7c7433` publication.
- [x] Production desktop browser visual verification and context-window smoke checks.
- [x] After `38834b8`, run all 39 existing Node tests, `node scripts/validate-game-content.mjs`, syntax checks and `git diff --check`; all passed.
- [x] After `11e1a04`, rerun all 39 Node tests, syntax checks across game/scripts/tests, `node scripts/validate-game-content.mjs` and `git diff --check`; all passed.
- [x] After `840610e`, run `node --check game/app.mjs`, `node --test` (40/40), `node scripts/validate-game-content.mjs` and `git diff --check`; all passed.
- [x] Production browser check after Pages run `45962041736`: English and Indonesian quest controls remained functional, route-chart opened the map, Escape closed the front window, shop returned to the field, and the visible save remained day 05 / 102 marks.
- [x] Production browser check after Pages run `45965078349`: the single quest panel measured 880×580px with a 21px heading; selecting a contract, showing/restoring the empty Open filter and opening the route map worked; the save remained at day 05 / 102 marks.
- [x] Production browser check after Pages run `45976274699`: right-click on Tarin's portrait opened Status and marked Tarin as selected; left-click on Mara opened Inventory; day 05 / 102 marks and saved indicator remained. Research main was read-only verified at `f52446e6a8f25a9cff4fe15a21e63b976df85317`; the encrypted vault blob remains `748f8863212c1a2911c53569e7c934293c5e4205`.
- [x] Before the map pass, fetch and confirm main and development at `b690d071317bea450abdf52cb72569ef3e1770b2`; verify `checkpoint/pre-expanded-local-map-2026-11-27` at that same head. Research main remains `f52446e6a8f25a9cff4fe15a21e63b976df85317`, and the vault fingerprint remains `748f8863212c1a2911c53569e7c934293c5e4205`.
- [x] Publish map implementation commit `188d0c2b5456b0f51fa4b206663546bbb36c6117` to main and development; both branches align, Pages run `45979347526` succeeded, and the local tree was checked against remote Git blob/tree hashes.
- [x] After the map pass, `node --check game/app.mjs`, `node --test` (41/41), `node scripts/validate-game-content.mjs` and `git diff --check` all passed.
- [x] Before the mode-guide pass, fetch `main` and development at `3c60a4472b375358cf1886422d33c4bd6322ea59` and verify the rollback point. Create remote checkpoint `checkpoint/pre-mode-controls-guide-2026-11-27` at that head.
- [x] Commit mode-guide implementation as `4c3ccbdea3be7b2e7f7b784649bcf02ef9e2661f`; update `main` and `development/v5-first-playable-slice` to the same commit. Pages run `45988310959` succeeded.
- [x] After the mode-guide change, syntax checks, all 42 Node tests, game-content validation and `git diff --check` pass. The research vault Git blob remains `748f8863212c1a2911c53569e7c934293c5e4205`.
- [x] Inspect the deployed System guide in English and Indonesian, close it, open/close the expanded map, and open/close shop without a transaction. Production remained at day 05 / 102 marks; restored the existing Indonesian preference.
- [x] Production check after Pages run `45979347526`: expanded map rendered both fictional routes and statuses, Escape closed it and restored focus, and the day 05 / 102-mark save remained unchanged.
- [x] Post-`4e1e930` production browser check: the cache-v8 build reloads into the illustrated town, inventory and quest windows layer, clicking focuses a window, Escape closes only the front one, shop mode is separate, and the saved journey remains day 05 / 102 marks. Both route images loaded after `1784c24`.
- [x] Post-`aa86f74` production screenshot and interaction check: the cache-v9 client shows the new inset rail, two windows remain over the field, clicking an exposed frame focuses it, Escape closes only the front window, and the save remains day 05 / 102 marks.
- [x] Post-`eb007f6` production check: the then-current build showed overlapping Inventory and Quest windows; clicking the exposed Inventory titlebar raised it and Escape closed it to reveal Quest. This result was subsequently superseded after correcting the 2017 screenshot interpretation.
- [x] Production browser check after `c32d9bf` and run `45950316946`: earlier three-zone HUD measured 303/690/354px, windows measured 432px with a 13px gap, focus/Escape worked, shop mode was distinct, and day 05 / 102 marks remained saved.
- [x] Production browser check after `e7c7433` and run `45958274697`: HUD measured 337/674/337px, windows measured 432×440px with a 13px gap, focus/Escape and shop mode worked, and day 05 / 102 marks remained saved.
- [x] Confirm successful Pages run `45947396844` corresponds to `eb007f632d0a5830015f33ca48b0391543e1e62e`; verify production browser loads the complete module without an app-script parse error.
- [x] Documentation follow-up committed as `967f574` and deployed successfully in Pages run 45927330146.
- [x] Final deployment record committed as `3366b2e` and deployed successfully in Pages run 45927567313; production workflow linked the run to that exact commit.
- [x] Historical Xian field screenshot visually compared with the production layout; date, scope and unknown patch are recorded in the fidelity review.
- [x] CSS-width browser smoke checks at 779px, 681px and 340px after the compact-client and notice-fix deployments; no visible horizontal scrolling, and the 340px save values remain visible after the notice clears.
- [ ] Physical-device and broader keyboard/accessibility verification remain open; live Chromium offline reload verified.


## Historical candidate-only follow-up — 27 November 2026 (pre-validation record)

Candidate branch: `candidate/quest-inset-detail-2026-11-27`, based on `b11a6bacc578230fdeebc11f5b7ccaa07ad6ddfd`. CSS implementation `ef8f2eab29641d1e5800f1f76502986df1d379ae`, cache bump `1825dde7b8c987a06d8644a71c965e01ad3e7bdb`. At the time of this historical entry production was v21; the subsequent validation and deployment record below supersedes it.

- Historical visual evidence: [Jawoonbi article, 17 Jan 2016](https://lasthero-xian2.blogspot.com/2016/01/quest-npc-jawoonbi-danau-1000-tahun.html) contains more than the field/NPC image previously inspected. The image-search result for its separate [quest-detail image](https://2.bp.blogspot.com/-6CUloTJx63k/VptBy0VnC_I/AAAAAAAAFec/OX_1MMDH-fQ/s400/01%2BSundry%2BMeat.JPG) visibly shows inset informational sections and bottom actions. A [Myohyun article image](https://2.bp.blogspot.com/-wxee3SMjHCU/Vps3MD_jYtI/AAAAAAAAFdw/EnM9py9viHI/s1600/03%2BBatu%2B1000%2BTahun.JPG) corroborates the broad sectioning. These images were inspected via image-search previews; article publication is not capture date, exact patch and server are not independently proven. The previously inspected field image is still a field image. No source assets or text were copied.
- [KotakGame's Xian Episode 2 listing](https://www.kotakgame.com/gamebox/detail/20/4623/The-Great-Merchant-Xian-Episode-2) identifies 8ternals and a 13 Feb 2015 release; [Duniaku's May 2015 event article](https://duniaku.idntimes.com/game/konsol-pc/event-besar-the-great-merchant-xian-00-ygqb6-lrh6p9/amp) provides publisher-era context. Neither establishes the patch of the quest images. The 24 Dec 2015 event screenshot lead in [the archive](https://lasthero-xian2.blogspot.com/2015/) could not be inspected (article retrieval blocked).
- [Community download page](https://xiantgmindo.blogspot.com/p/xian-great-merchant.html): comments on 27 Nov 2019 and 20 Jan 2020 distinguish the linked Global client from the Indonesian server; the latter reports Indonesian server closure. Treat as a community report, not an independently verified shutdown date. Xian branding is not proof of server identity. [15 May 2026 Xian-labelled video](https://www.youtube.com/watch?v=oz3jYsZuvQo) lists a full-client download dated 09/02/26; no footage frame or server/build linkage verified. [6 Feb 2025 inventory video](https://www.youtube.com/watch?v=DFWIMLM4mMU) is another uninspected lead. Do not infer capture dates from descriptions or Global Server evidence.
- Candidate adaptation: original CSS-only quest detail insets for summary, progress heading, milestones and action footer; summary text 11px, milestone text 10px with wrapping; single-column contract/detail layout at viewport widths <=600px, 36px minimum route action height there. Existing desktop outer window size and lower HUD unchanged. These are original readability decisions informed by historical panel organization, not measured Xian proportions. Candidate PWA shell v22 changes only the cache name; all shell entries and logic retained.
- Verification performed in this session: remote CSS is append-only apart from final whitespace; remote app.mjs and development data/vault.json contents and blob SHAs match main. A local Chromium **synthetic fixture** using the relevant base CSS rules and exact candidate CSS confirmed two columns at 880px, one at 600/340px, 11px summary, wrapping milestone text, 36px narrow action and no document horizontal overflow at those widths. This fixture is not a full application or live game check. Container could not resolve GitHub; full clone, existing Node test suite, content validation, full-tree diff check, real browser interactions and deployment verification were not possible in this session. Research main was read-only at `f52446e6a8f25a9cff4fe15a21e63b976df85317`; direct research vault path lookup returned 404, but development `data/vault.json` remains blob `748f8863212c1a2911c53569e7c934293c5e4205`.
- Next: fetch candidate and main heads, inspect full diff, run existing Node tests and content validation, exercise the actual quest window on desktop and narrow browser (including paired windows, filtering, empty state, route-chart action, localization, Escape and unchanged save), then promote only if successful. Verify Pages deployment and canonical live game, sync docs/main/development, and continue seeking an inspectable frame tied to a named server and patch. Fidelity gate remains open; retain “playable prototype; TGM interface fidelity in progress.”

- [x] Inspect additional historical quest-detail previews and record the server-identity caveat.
- [x] Commit original CSS-only quest inset candidate and cache bump on isolated branch.
- [x] Run full repository and real browser validation; promote, deploy and verify v22 candidate.
- [x] Improve paired desktop quest-window readability; validate and deploy v23.
- [x] Verify actual live Chrome offline reload for v22 and v23 on disposable profiles.

## Verified quest detail and paired-layout releases — 27 November 2026

- v22: candidate `b5cd70856abb9974dd19f07aa12c1d3c27734a6c` initially passed 40/42 tests; two PWA assertions still expected v21. Commit `1cbab01ab38c9fc44b9cd6b7e45249948b169a79` corrects them and asserts old cache removal. All 42 tests, syntax, content validation and Git diff checks passed in run 45998086065. A first browser harness expectation was corrected to account for the two intentional language-change log entries; all other save state was compared exactly. Pages 45998288370 succeeded; live verification 45998465634 confirmed byte-identical CSS/service worker, actual Chrome game interactions and offline reload.
- v23: original CSS-only paired desktop quest layout improves the cramped detail seen in the v22 browser screenshot. At 1363×936 the detail spans 384.125px and two compact contract cards are 182.062px each. The outer paired window geometry and single-window layout remain unchanged. At 390×844 and 340×740 the single-column narrow layout remains intact; no horizontal document overflow. The historical 2017 side-by-side window and 2016 inset detail evidence inform the broad organization, not exact measurements. Scroll is still required to read all milestones in the height-limited paired window. Implementation head `c9b1047f54c8c80d0c37bacc24c6e6940b491cd7`; 42/42, syntax, content, diff and browser/offline checks in 45998588961; Pages 45998737438 succeeded; live run 45998825387 passed byte comparison, all three viewports, filters, detail selection, empty state, bilingual controls, route-chart action, Escape/focus, save reload and actual offline reload through the active worker.
- The validation branch `validation/quest-inset-detail-2026-11-27` retains the isolated GitHub Actions workflow (head `e2a434f718f63017886572dfe7033d76f9d7171a`); it checks out the exact candidate SHA, uses a disposable browser profile, and adds no shipped dependency. Local container DNS did not permit cloning, so full-repository checks ran in GitHub Actions. The disposable saves were seeded day 05 / 102 marks; actual user local storage was never accessed or changed. Physical Android/iOS and Windows Edge install and broader accessibility checks remain open.
- Recovery: `checkpoint/pre-quest-candidate-validation-2026-11-27` at `b5cd70856abb9974dd19f07aa12c1d3c27734a6c`; `checkpoint/pre-quest-inset-promotion-2026-11-27` at `b11a6bacc578230fdeebc11f5b7ccaa07ad6ddfd`; `checkpoint/pre-quest-paired-layout-2026-11-27` at `1cbab01ab38c9fc44b9cd6b7e45249948b169a79`. Candidate branches retained. No gameplay, original assets, save schema or encrypted vault changed. Research main remains read-only at `f52446e6a8f25a9cff4fe15a21e63b976df85317`; its actual vault path `dist-github-pages/data/vault.json` and development `data/vault.json` share blob `748f8863212c1a2911c53569e7c934293c5e4205`.
- Evidence correction: the [26 Aug 2019 Repeat Loop quest guide](https://repeatloop.blogspot.com/2019/08/Tips-Newbie-Xian-Online.html) discusses the Global Server after Indonesian releases; the same community's [27 Mar 2019 article](https://repeatloop.blogspot.com/2019/03/download-xian-great-merchant-server-international.html) reports the Indonesian server closed 28 Jan 2018. The shutdown date is a community report, not independently verified. The quest panel is a Global-context comparator with unverified image provenance and patch, not established Indonesian Xian footage. The [10 Jul 2016 Indonesian Episode 2 introduction](https://xiantgmindo.blogspot.com/2016/07/game-intro-xian-tgm-indonesia-episode-2.html) gives an explicit Indonesian-server guide context and describes client controls; its images' actual capture build remains unverified. KotakGame's [Episode 2 listing](https://www.kotakgame.com/gamebox/detail/6/4623/The-Great-Merchant-Xian-Episode-2) notes a 27 Jul 2015 screenshot update, but direct retrieval returned 403 and no linked screenshot was inspected. January 2016 quest image previews and January 2017 field frame remain historical only; Xian-labelled later video titles do not establish server identity. Seek an inspectable frame paired with a named server and verifiable patch; do not substitute Global patch notices for Xian evidence. The fidelity gate remains open.

## Verified Inventory and Status release — 27 November 2026

- Candidate implementation `be7ddd88e5b25fee9fdbbc9a7f63c29f21a53457` groups existing selected-character HP/Focus and equipped-weapon context with Inventory cargo, and adds a selected-character Status card with accessible crew selectors. It adds no game rules, assets or save fields.
- Isolated validation run `46009842569`: 42/42 tests, syntax, content validation, Git diff/preservation checks, desktop 1363×936 and mobile 390×844/340×740 behavior, localization, save preservation, reload persistence and v24 offline reload passed.
- Rollback checkpoint: `checkpoint/pre-inventory-status-pass-2026-11-27` at `936f6eae66896c14e0e4c0e0016e7da9a0d9900b`. Pages deployment `46010209631` succeeded; production review confirmed the new panels and retained day 05 / 102-mark save. Live offline mode was not opened in the user's browser; the isolated CI browser performed the offline reload.
- Historical Indonesian Episode 2, Global Server and unidentified/mixed-source evidence remain separate in [the evidence ledger](inventory-status-evidence-2026-11-27.md). Exact Xian geometry, patch and detailed controls remain unresolved; keep the fidelity gate open.


## Verified HUD readability release — 28 November 2026

Implementation commit `9c537e5e4973d645ebd9f546dce224758515196d`; candidate `candidate/hud-readability-pass-2026-11-28`; rollback `checkpoint/pre-hud-readability-pass-2026-11-28` at base `9efb48ad84b834da0a77754ca4301b26ade37691`.

- [x] Search for inspectable, version-identifiable Xian screenshots and keep Indonesian Episode 2, Global Server, HK/TW and unidentified/mixed-source material separate; no qualifying Xian frame was found.
- [x] Improve responsive HUD readability: five-column/two-row menu, wrapped 8px labels, 8–9px overview/chat labels and 44px menu-button minimum height; bump the PWA cache to v25.
- [x] Validation run `46084604216`: 42/42 tests; syntax, content, diff and game-state preservation checks; Chromium desktop 1363×936 and mobile 390×844/340×740; English/Indonesian labels, save selection/reload preservation and actual offline reload passed.
- [x] Promote after validation. Pages run `46084804013` succeeded; live CSS and service worker match commit `9c537e5` byte-for-byte, and the production browser showed the updated Indonesian menu with day 05 / 102 marks visible.

No gameplay, save schema, source asset or encrypted vault changed. Physical Android/iOS, broader keyboard/accessibility and offline testing in the user's production browser remain open. The blueprint fidelity gate remains open.

## Verified keyboard-focus pass — 28 November 2026

- [x] Add keyboard focus placement to client-window open/front/close and Escape flows; bump the service-worker cache to v26.
- [x] Validate candidate `f272f5ee567d3659da16822ddfe32b45cb1fb8a8`: run `46095629624` passed 43/43 tests and Chromium checks at 1363×936, 390×844 and 340×740, including bilingual labels, save preservation, reload and offline PWA behavior.
- [x] Promote the validated candidate to `main` and `development/v5-first-playable-slice`; Pages run `46095920214` succeeded and the live v26 service worker/game were checked read-only.
- [ ] Continue searching for an inspectable Xian frame paired with a known or narrowed client build. The 28 Nov follow-up added a 2022 Xian Indonesia-labelled RepeatLoop video, but its player stayed black at 0:00 after one reload and showed no footage build. Wayback availability metadata identifies a 30 Apr 2016 capture for the 8ternals V2.6019 notice, but direct replay says the URL is not archived; the notice does not tie its label to a frame. Exact-version search also found a third-party USA-version V2.6019 reference, which remains separate. The V2.5404 banner, Feature guide, `[2.52GS] / TW2` Taiwan/private-server cover and Software Informer login screen remain nonqualifying. Preserve all source categories; see [the evidence ledger](hud-readability-evidence-2026-11-28.md).

The rollback checkpoint is `checkpoint/pre-keyboard-window-focus-pass-2026-11-28` at base `251fee77588cd8432c86bde12a0b1af167472b4f`. Research remains read-only; the encrypted vault is unchanged. Keep physical Android/iOS, broader keyboard/accessibility checks and direct offline testing in the user's production browser open. The TGM fidelity gate remains open.


### Continued source-search record — 28 November 2026

- [x] Recheck the 8ternals patch-notice availability record and try its returned Wayback capture URL. The API reports the 30 April 2016 snapshot, but the direct replay says the URL is not archived.
- [x] Search exact V2.6019 references, Xian Indonesia page/video leads and indexed images. The RepeatLoop video metadata is dated 24 August 2022, but the player stayed black after one reload; a third-party USA-version V2.6019 mention is excluded as non-Xian. No qualifying gameplay frame/build link was found.
- [ ] Continue the version-identifiable Xian frame search. Do not retune geometry, controls or gameplay based on these leads.


### Coin-event example follow-up — 28 November 2026

- [x] Search exact coin-name, 8ternals event URL, Facebook page, community archive and image-index terms; record the exact queries in the evidence ledger.
- [x] Inspect the current Duniaku article rendering and its current header image. The article refers to an example Aged/Victory Coin screenshot, but the example is absent from the current body; the visible header is an IDN placeholder, not a game frame.
- [x] Check Wayback availability for the linked old 8ternals event page at timestamp 201505. The API returned no snapshot for that timestamp; record this separately from direct replay. The legacy page itself was not inspectable and no origin status was verified.
- [ ] Find an inspectable original field/context-window frame linked to a known or reasonably narrowed Xian client build. Do not change UI or geometry based on the article text, marketing, or version labels alone.

### Xian publisher-channel archive follow-up — 28 November 2026

- [x] Inspect a newly found Xian Episode 2 publisher-labelled YouTube archive and its tutorial thumbnails. The visible previews are historical comparators; no patch/build or capture date is linked, and the opened video remained at 0:00.
- [x] Check new Wadah Games and 3CUSTOMPAINT routes; neither yielded an inspectable client frame tied to a build.
- [ ] Continue the build-linked frame search. Keep prototype geometry unchanged and the TGM fidelity gate open. Exact searches and evidence limits are in `docs/hud-readability-evidence-2026-11-28.md`.


### Xian Indonesian guide image follow-up — 28 November 2026

- [x] Inspect the newly found 6 October 2017 Xian TGM Indonesia community-guide route and its embedded syw0008.bmp inventory crop (328×188).
- [x] Keep the post’s Indonesian Episode 2 context separate from the image’s unverified source, capture date, server and build; log the crop as an unidentified/mixed-source historical comparator only.
- [ ] Continue seeking a new public frame/post linked to a known or reasonably narrowed Xian build. Do not adjust the UI from this crop. Preserve the fidelity gate and product status.

### Xian screenshot-guide route follow-up — 28 November 2026

- [x] Inspect the new 7 January 2016 Indonesian Xian screenshot-instructions post and its embedded example; it shows a Windows Explorer folder view, not a game frame.
- [x] Keep the article date separate from any screenshot capture date; no server/build/patch can be identified from this route.
- [ ] Continue searching only new public routes for an inspectable frame tied to a known or reasonably narrowed Xian build. Keep the fidelity gate open and do not change UI from this non-qualifying route.

### KotakGame catalog route — 28 November 2026

- [x] Check the newly found KotakGame Xian Episode 2 catalog result. It lists a 27 July 2015 “Screenshot Update,” but direct page retrieval returned HTTP 403 and no image/build link was inspectable.
- [x] Classify it as Indonesian catalog metadata only; do not treat the label as a screenshot or infer a build.
- [ ] Continue searching only new public routes for an inspectable frame linked to a known or reasonably narrowed Xian build. Keep UI and fidelity status unchanged.

### RepeatLoop image-source check — 28 November 2026

- [x] Inspect the new dated RepeatLoop community article and open its two embedded images at their original public URLs.
- [x] Record the visible character-selection screen and partial field/HUD/chat crop without treating article date as capture date.
- [x] Keep both images unidentified/mixed-source; neither is tied to a server, capture build or patch.
- [ ] Continue only with new public routes that can link an inspectable frame to a known or reasonably narrowed build. Do not change UI from these comparators; keep the fidelity gate open.

### New public-route search — 28 November 2026

The newly inspected Duniaku, Lasthero and XianTGMIndo routes did not expose an inspectable frame linked to a known or reasonably narrowed build. A RepeatLoop patch article is explicitly International-context and text-only. No interface change is supported; keep the evidence task open and preserve the region categories. Details and access limits are in the [evidence ledger](hud-readability-evidence-2026-11-28.md).


## Strategic research portfolio — 2 December 2026

Governance-only mapping; no previous completion boxes or evidence acceptance criteria changed. See [Research Coverage Matrix](RESEARCH-COVERAGE-MATRIX.md) and [Knowledge Base Index](KNOWLEDGE-BASE-INDEX.md).

- [x] Consolidate latest released public research HANDOFF and state-only release snapshots into canonical public knowledge navigation.
- [x] Install v2.2 research-efficiency, knowledge-consolidation and dynamic workstream routing, retaining the prior five protocols.
- [ ] A (P0): close four open provenance gates only through qualifying independent evidence; see matrix A1–A4.
- [ ] B (P0 strategic priority): authorized secure read-only private legacy inventory, deduplication, provenance/conflict review, full accessible blueprint mapping, P0 reassessment and private knowledge consolidation. Follow [Legacy Integration Plan](LEGACY-INTEGRATION-PLAN.md); access, destination, completeness and retrieval remain to verify.
- [ ] C (P1 independent evidence-only): use genuinely new public routes to establish version-scoped history, UI, geography, economy, trade, mercenary, combat, inventory, production, quest, guild and progression gaps; return to P0 on credible leads. Update public coverage where authorized.
- [ ] D (P1 independent development/QA): prepare dependency/acceptance mapping; actual physical-device, broader keyboard/screen-reader and offline validation or original prototype implementation requires separate authorization. Do not run tests or change production under evidence-only scope.

Do not interpret workstream effort shares as measured progress or permission to bypass safeguards. Preserve all earlier backlog history; the full private blueprint has not been audited. Temporary A/B/C/D allocation is 20/60/10/10 during secure integration; no implementation/testing authorization is implied.


## v3.0 Dot-led execution — 3 December 2026

- [x] Install agent entry point, 13-protocol master, public-safe execution queue, provisional public requirement crosswalk, scoped standing development authorization and quality gates.
- [ ] B-RECOVER: verify actual Dot capabilities; recover Session 15 private local checkpoint into an approved shared private destination; verify readback and access. Library previously unavailable, do not assume retrieval. Preserve session-05 uncertainty.
- [ ] B-AUDIT/B-MAP/B-RETRIEVE: finish authorized private upstream source review, claim-level consolidation, ultimate blueprint reconciliation and independent Dot/laptop/mobile retrieval. No private-derived publication without content-specific approval.
- [ ] A1–A4: four P0 gates remain open; genuinely new qualifying routes only. C: new public gap research per matrix.
- [ ] D-BASELINE: independently verify current code/tests and disposable functional baseline on exact SHA when actual capability exists; subsequent bounded D candidates, tests and gated release now authorized under DEVELOPMENT-AUTHORIZATION.md and PROJECT-QUALITY-GATES.md. No unrelated changes, user save access or unsupported fidelity claims. Physical-device/accessibility/direct-production-offline remain open.

Prior planning-only restrictions describe historical evidence-only tasks. Current D authorization applies only to separately claimed eligible D tasks. Use [execution queue](EXECUTION-QUEUE.json), [traceability](BLUEPRINT-TRACEABILITY-MATRIX.md) and [Dot orchestration](DOT-ORCHESTRATION.md). No full completion claim until actual approved ultimate blueprint acceptance is verified.


## v3.1 continuous cloud and final acceptance — 4 December 2026
- [x] Governance directive, manual review queue and Android/laptop final acceptance register installed.
- [x] D-BASELINE, D-KEYBOARD-RELEASE, D-RECOVERY-RELEASE and D-ANDROID-MAP-TARGET-FIX recorded VERIFIED in the current queue. The map-target release uses the existing 51/51 candidate run and has exact Pages/live-CSS verification; physical Android remains open.
- [ ] Verify actual Luna Max cloud task settings and supported successor mechanism; use single recovery schedule only if needed; no duplicate tasks.
- [x] D-ANDROID-CLOUD: the separate owner-private candidate was prepared/read back and the parent verified the task; `CP-ANDROID-CLOUD` remains PARTIAL and the physical owner review remains PENDING. Do not use that Android QA Site as laptop acceptance.
- [ ] D-LAPTOP-CLOUD: cache/offline update and representative gameplay loop are verified; the 683×450 DPR1 layout proxy passed; actual browser zoom remains BLOCKED because the cloud zoom extension/settings were unavailable. `CP-LAPTOP-CLOUD` remains PARTIAL.
- [ ] D-LAPTOP-PHYSICAL: owner review `MR-LAPTOP-ACCESSIBILITY-2026-12-04` is PENDING on the exact public v26 release in a fresh browser profile. It does not close the physical acceptance gate or satisfy the D-LAPTOP-CLOUD dependency.
- [ ] Continue B/A/C and substantive eligible blueprint-aligned D work, resolve all required evidence, tests and approvals; Q9/CP-FINAL only after actual dual-platform and ultimate blueprint acceptance.
See [current queue](EXECUTION-QUEUE.json) and [completion register](CROSS-PLATFORM-COMPLETION.md). This release adds a published code checkpoint and prior candidate cloud evidence; no physical-device or Xian-fidelity acceptance is claimed.


## 4 December 2026 — coarse-pointer map-target release

- [x] Release the narrowly scoped coarse-pointer mini-map target adjustment in `game/styles.css`; no app logic, game rules, assets, manifest, service worker or saves changed. Exact release: `6490c6f93ed2c9fa518e5b6b244c8de88b29ce89`, game tree `6baeb4b3ed33f58e1ddff224f2a73d909e8aaf83`, rollback `c6aea4857372d1713d78267aaf31a012b37fc3b5`.
- [x] Verify Pages run [47257712478](https://github.com/drewsebastians/great-merchant-research-site/actions/runs/47257712478) on the exact release and a fresh direct CSS fetch (HTTP 200, `text/css; charset=utf-8`, 71,258 bytes, SHA-256 `957023769e97cb17e7149be209878adc284aca25fa0b4c9f70df6296cf224670`). The isolated candidate's earlier 51/51 suite and touch checks are carried forward, not rerun.
- [ ] D-ANDROID-CLOUD: parent verifies the release and prepares the separate immutable candidate before any QA Site changes or cloud checks.
- [ ] D-ANDROID-PHYSICAL: real Android installation/touch/orientation/offline acceptance remains pending and is parked with exact instructions in [manual review](MANUAL-REVIEW-QUEUE.json).
- [ ] Xian fidelity, P0 research and Q9 remain open.


## 4 December 2026 — laptop enlargement checkpoint and bounded pause

- [x] Verify the parent-run layout-only narrow-laptop proxy on public release `6490c6f93ed2c9fa518e5b6b244c8de88b29ce89` / game tree `6baeb4b3ed33f58e1ddff224f2a73d909e8aaf83`: at DPR1, 683×450, keyboard reached English Preferences and Buy Ration with visible focus, unobscured hit targets, no horizontal overflow, gameplay unchanged, and zero page/console/external errors.
- [ ] True browser zoom remains BLOCKED/NOT TESTED: the Chromium-local extension did not load and `chrome://settings/appearance` was unavailable. Do not equate the proxy with browser zoom or claim WCAG/physical acceptance.
- [ ] B-RECOVER remains BLOCKED. The newly available Library search route found no matching Session 15 reference after one simpler retry; no private content was read and zero results do not prove absence. Resume only with an exact approved file/folder reference or changed access.
- [ ] Physical laptop review `MR-LAPTOP-ACCESSIBILITY-2026-12-04` and the existing Android owner review remain PENDING. No new qualifying A/C lead, actual bug or isolated device is available; cloud execution is PAUSED_BLOCKED, while project/Q9/P0 remain open.
