import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const elements = new Map();
const townHotspots = new Map();
const battleControls = new Map();
const townActionWindows = new Map();
const clickHandlers = [];
const submitHandlers = [];
const contextMenuHandlers = [];
const keyHandlers = [];
const storage = new Map();
let scheduledNoticeTimer = null;
let nextNoticeTimerId = 0;
const scheduledIntervals = [];
const guideFocusables = ["close", "skip", "next"].map((name) => ({ name, focus() { document.activeElement = this; } }));
function element(selector) {
  if (!elements.has(selector)) elements.set(selector, {
    innerHTML: "", textContent: "", disabled: false, style: {}, dataset: {}, value: "",
    classList: {
      values: new Set(),
      toggle(name, force) {
        const enabled = force ?? !this.values.has(name);
        if (enabled) this.values.add(name);
        else this.values.delete(name);
        return enabled;
      },
      contains(name) { return this.values.has(name); }
    },
    setAttribute() {}, focus() { document.activeElement = this; }
  });
  return elements.get(selector);
}
globalThis.document = {
  documentElement: { lang: "en" },
  activeElement: null,
  querySelector(selector) {
    if (selector.startsWith('.client-window.window-active[data-window-name="')) return townActionWindows.get(selector) || null;
    if (selector.startsWith(".battlefield-view ")) return battleControls.get(selector) || null;
    return townHotspots.get(selector) || element(selector);
  },
  querySelectorAll() { return []; },
  addEventListener(type, handler) {
    if (type === "click") clickHandlers.push(handler);
    else if (type === "submit") submitHandlers.push(handler);
    else if (type === "contextmenu") contextMenuHandlers.push(handler);
    else keyHandlers.push(handler);
  },
  body: { dataset: {} }
};
element("#guide-layer").querySelector = (selector) => selector === "[data-guide-next]" ? guideFocusables[2] : null;
element("#guide-layer").querySelectorAll = () => guideFocusables;
globalThis.window = {
  confirm: () => true,
  setTimeout(callback, delay) {
    const id = ++nextNoticeTimerId;
    scheduledNoticeTimer = { id, callback, delay };
    return id;
  },
  clearTimeout(id) { if (scheduledNoticeTimer?.id === id) scheduledNoticeTimer = null; },
  setInterval(callback, delay) {
    const id = ++nextNoticeTimerId;
    scheduledIntervals.push({ id, callback, delay });
    return id;
  },
  clearInterval() {},
  localStorage: {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, String(value)); },
    removeItem(key) { storage.delete(key); }
  }
};
function fireNoticeTimer() {
  const timer = scheduledNoticeTimer;
  scheduledNoticeTimer = null;
  timer?.callback();
}
await import("../game/app.mjs?client-shell-test");
const gameStyles = await readFile(new URL("../game/styles.css", import.meta.url), "utf8");
const gameHtml = await readFile(new URL("../game/index.html", import.meta.url), "utf8");
const gameApp = await readFile(new URL("../game/app.mjs", import.meta.url), "utf8");
const worldContent = element("#world-content");
let worldContentHtml = worldContent.innerHTML;
Object.defineProperty(worldContent, "innerHTML", {
  configurable: true,
  get() { return worldContentHtml; },
  set(html) {
    worldContentHtml = html;
    for (const hotspot of townHotspots.values()) {
      if (document.activeElement === hotspot) document.activeElement = document.body;
      hotspot.isConnected = false;
    }
    townHotspots.clear();
    for (const control of battleControls.values()) {
      if (document.activeElement === control) document.activeElement = document.body;
      control.isConnected = false;
    }
    battleControls.clear();
    for (const name of ["travel", "market"]) {
      if (!html.includes('data-town-hotspot="' + name + '"')) continue;
      townHotspots.set('[data-town-hotspot="' + name + '"]', {
        dataset: { window: name, townHotspot: name },
        isConnected: true,
        focus() { if (this.isConnected) document.activeElement = this; }
      });
    }
    if (html.includes('class="battlefield-view"')) {
      let firstEnabledTarget = null;
      for (const match of html.matchAll(/<button\b[^>]*class="[^"]*\benemy-token\b[^"]*"[^>]*data-target="([^"]+)"[^>]*>/g)) {
        const disabled = /\sdisabled(?:\s|>)/.test(match[0]);
        const control = {
          dataset: { target: match[1] },
          disabled,
          isConnected: true,
          closest(selector) { return selector === ".battlefield-view" ? this : null; },
          focus() { if (this.isConnected && !this.disabled) document.activeElement = this; }
        };
        battleControls.set('.battlefield-view [data-target="' + match[1] + '"]', control);
        if (!disabled && !firstEnabledTarget) firstEnabledTarget = control;
      }
      if (firstEnabledTarget) battleControls.set(".battlefield-view .enemy-token:not(:disabled)", firstEnabledTarget);
      for (const match of html.matchAll(/<button\b[^>]*data-action="([^"]+)"[^>]*>/g)) {
        const control = {
          dataset: { action: match[1] },
          disabled: /\sdisabled(?:\s|>)/.test(match[0]),
          isConnected: true,
          closest(selector) { return selector === ".battlefield-view" ? this : null; },
          focus() { if (this.isConnected && !this.disabled) document.activeElement = this; }
        };
        battleControls.set('.battlefield-view [data-action="' + match[1] + '"]', control);
      }
    }
  }
});
worldContent.innerHTML = worldContentHtml;
const clientWindowRoot = element("#client-window-root");
let clientWindowHtml = clientWindowRoot.innerHTML;
Object.defineProperty(clientWindowRoot, "innerHTML", {
  configurable: true,
  get() { return clientWindowHtml; },
  set(html) {
    clientWindowHtml = html;
    for (const dialog of townActionWindows.values()) {
      for (const control of [...dialog.controls, dialog.closeButton]) {
        if (document.activeElement === control) document.activeElement = document.body;
        control.isConnected = false;
      }
    }
    townActionWindows.clear();
    const windowMatches = [...html.matchAll(/<section class="client-window ([^"]+)" data-window-name="([^"]+)"/g)];
    for (let index = 0; index < windowMatches.length; index += 1) {
      const match = windowMatches[index];
      const [, classes, windowName] = match;
      if (!["market", "character"].includes(windowName) || !classes.split(/\s+/).includes("window-active")) continue;
      const sectionStart = match.index + match[0].length;
      const sectionEnd = windowMatches[index + 1]?.index ?? html.length;
      const sectionHtml = html.slice(sectionStart, sectionEnd);
      const selector = '.client-window.window-active[data-window-name="' + windowName + '"]';
      const closeButton = element('[data-window-name="' + windowName + '"] .window-close');
      closeButton.disabled = false;
      closeButton.isConnected = true;
      closeButton.focusCalls = 0;
      closeButton.focus = function () {
        this.focusCalls += 1;
        if (this.isConnected !== false && !this.disabled) document.activeElement = this;
      };
      const dialog = {
        dataset: { windowName },
        classList: { contains(value) { return classes.split(/\s+/).includes(value); } },
        controls: [],
        closeButton,
        querySelectorAll(selector) {
          return selector === 'button[data-action]' ? this.controls : [];
        },
        querySelector(selector) { return selector === '.window-close' ? closeButton : null; }
      };
      for (const buttonMatch of sectionHtml.matchAll(/<button\b([^>]*)>/g)) {
        const attributes = buttonMatch[1];
        const actionName = attributes.match(/\bdata-action="([^"]+)"/)?.[1];
        if (!actionName) continue;
        dialog.controls.push({
          dataset: {
            action: actionName,
            item: attributes.match(/\bdata-item="([^"]+)"/)?.[1]
          },
          disabled: /\sdisabled(?:\s|$)/.test(attributes),
          isConnected: true,
          focusCalls: 0,
          closest(selector) {
            return selector === ".client-window" || selector === "[data-window-name]" ? dialog : null;
          },
          focus() {
            this.focusCalls += 1;
            if (this.isConnected && !this.disabled) document.activeElement = this;
          }
        });
      }
      townActionWindows.set(selector, dialog);
    }
  }
});
const staticIds = new Set([...gameHtml.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));

function savedState() { return JSON.parse(storage.get("wayfarers-ledger:v5:save")); }
function fakeButton(dataset = {}, options = {}) {
  return { dataset, disabled: false, ...options };
}
function click(button, detail, { focus = true } = {}) {
  if (detail === 0 && focus) document.activeElement = button;
  const target = { closest(selector) {
    if (selector === '[data-action^="onboarding-"]') return button?.dataset?.action?.startsWith("onboarding-") ? button : null;
    if (selector === ".guide-backdrop") return button?.backdrop ? button : null;
    if (selector === ".guide-dialog") return button?.insideGuide ? button : null;
    if (selector === "[data-unit-select]") return button?.dataset?.unitSelect ? button : null;
    if (selector === "[data-status-unit-select]") return button?.dataset?.statusUnitSelect ? button : null;
    if (selector === "[data-formation-front]") return button?.dataset?.formationFront ? button : null;
    if (selector === "[data-route]") return button?.dataset?.route ? button : null;
    if (selector === "[data-target]") return button?.dataset?.target ? button : null;
    if (selector === "[data-window-name]") return button?.dataset?.windowName ? button : button?.closest?.(selector) || null;
    if (selector === "button") return button || null;
    return null;
  } };
  clickHandlers.at(-1)({ target, detail });
}
function contextMenu(button) {
  let prevented = false;
  const target = { closest(selector) {
    if (selector === "#portrait-rail [data-unit-select]") return button?.inPortraitRail && button?.dataset?.unitSelect ? button : null;
    return null;
  } };
  contextMenuHandlers.at(-1)({ target, preventDefault() { prevented = true; } });
  return prevented;
}
function openWindow(name) { click(fakeButton({ window: name })); }
function action(name, extra = {}) { click(fakeButton({ action: name, ...extra })); }

test("desktop shell is scene-first with client portraits, minimap, HUD, chat and contextual windows", () => {
  for (const id of ["screen-eyebrow", "screen-title", "phase-label", "day-count", "campaign-date", "campaign-season", "campaign-day-label", "device-time", "clock-label", "portrait-rail", "world-content", "mini-map-root", "map-overlay-root", "overview-strip", "client-menu", "chat-feed", "client-window-root", "save-state"]) {
    assert.match(gameHtml, new RegExp('id="' + id + '"'));
  }
  for (const [, id] of gameApp.matchAll(/(?:document\.querySelector|\$)\("#([^\"]+)"\)/g)) assert.ok(staticIds.has(id), `Missing static shell node: #${id}`);
  assert.match(gameHtml, /id="portrait-rail"/);
  assert.match(gameHtml, /id="mini-map-root"/);
  assert.match(gameHtml, /id="overview-strip"/);
  assert.match(gameHtml, /id="client-menu"/);
  assert.match(gameHtml, /id="local-chat-form"/);
  assert.match(element("#world-content").innerHTML, /world-scene town-scene/);
  assert.match(element("#world-content").innerHTML, /Hearthcross/);
  assert.match(element("#portrait-rail").innerHTML, /Mara/);
  assert.match(element("#mini-map-root").innerHTML, /mini-map/);
  assert.match(element("#mini-map-root").innerHTML, /data-action="map-maximize"/);
  assert.match(element("#overview-strip").innerHTML, /TOTAL ATTACK|ATTACK/);
  assert.match(element("#overview-strip").innerHTML, /RATIONS/);
  assert.doesNotMatch(element("#overview-strip").innerHTML, /STAMINA/);
  assert.match(element("#campaign-season").textContent, /YEAR 01 · BUDBREAK/);
  assert.match(element("#day-count").textContent, /^01$/);
  assert.match(element("#device-time").textContent, /^\d{2}:\d{2}$/);
  assert.equal(scheduledIntervals.find((timer) => timer.delay === 30_000)?.delay, 30_000);
  scheduledIntervals.find((timer) => timer.delay === 30_000)?.callback();
  assert.match(element("#device-time").textContent, /^\d{2}:\d{2}$/);
  assert.match(element("#client-menu").innerHTML, /data-window="inventory"/);
  assert.equal(element("#client-window-root").innerHTML, "");
  assert.match(gameHtml, /id="map-overlay-root"/);
  assert.match(gameStyles, /grid-template-columns: 74px minmax\(0, 1fr\)/);
  assert.match(gameStyles, /\.world-scene\.town-scene \{ background-image: url\("\.\/assets\/hearthcross-field\.jpg"\); \}/);
  assert.match(gameStyles, /\.world-scene\.road-scene \{ background-image: url\("\.\/assets\/mosswind-road\.jpg"\); \}/);
  assert.match(gameStyles, /\.world-scene\.quarry-scene \{ background-image: url\("\.\/assets\/amber-quarry\.jpg"\); \}/);
  assert.match(gameHtml, /class="topbar" aria-label="Client controls"/);
  assert.match(gameHtml, /class="client-heading sr-only" aria-live="polite"/);
  assert.doesNotMatch(gameHtml, /class="brand"/);
  assert.match(gameStyles, /\.topbar \{ height: 28px; display: flex;/);
  assert.match(gameStyles, /grid-template-rows: minmax\(330px, 1fr\) 118px/);
  assert.match(gameStyles, /\.lower-hud \{[^}]*minmax\(0,1fr\) minmax\(0,2fr\) minmax\(0,1fr\)[^}]*padding: 4px 8px;[^}]*border-bottom:/);
  assert.match(gameHtml, /class="client-controls" role="group" aria-label="Client menu and campaign date"/);
  assert.match(gameStyles, /\.client-menu \{ display: grid; grid-template-columns: repeat\(7, minmax\(0,1fr\)\); grid-template-rows: 1fr 1fr;/);
  assert.match(gameStyles, /\.client-menu-button\.state-toggle:nth-child\(8\) \{ grid-column: 1 \/ span 3; grid-row: 2; \}/);
  assert.match(gameStyles, /\.client-menu-button\.state-toggle:nth-child\(9\) \{ grid-column: 5 \/ span 3; grid-row: 2; \}/);
  assert.match(gameStyles, /\.client-window::before \{[^}]*background:/);
  assert.match(gameStyles, /\.client-window::before \{[^}]*radial-gradient\(circle/);
  assert.match(gameStyles, /\.client-window::after \{[^}]*inset: 4px; border: 1px solid/);
  assert.match(gameStyles, /\.client-window::after \{[^}]*radial-gradient\(circle[^}]*linear-gradient\(90deg, transparent, rgba\(221,191,125/);
  assert.match(gameStyles, /\.client-window \{[^}]*0 0 0 3px rgba\(207,180,120,\.32\)/);
  assert.match(gameStyles, /\.client-window-layer \{[^}]*pointer-events: none/);
  assert.match(gameStyles, /\.client-window:not\(\.window-active\) \{ display: none; \}/);
  assert.match(gameStyles, /\.window-titlebar \{ min-height: 32px;/);
  assert.match(gameStyles, /\.window-titlebar \{[^}]*url\("\.\/assets\/window-engraving\.svg"\)/);
  assert.match(gameStyles, /\.window-titlebar \{[^}]*border-top: 1px solid/);
  assert.match(gameStyles, /\.window-titlebar h2 \{[^}]*font: 14px\/1\.1 var\(--serif\);/);
  assert.match(gameStyles, /\.screen-status \{ display: none; \}/);
  assert.match(gameStyles, /@media \(max-width: 900px\)/);
  assert.match(gameStyles, /@media \(max-height: 700px\) and \(min-width: 901px\)/);
  assert.match(gameStyles, /grid-template-rows: minmax\(300px,1fr\) 120px/);
  assert.match(gameStyles, /grid-template-columns: minmax\(0,1fr\) minmax\(0,2fr\) minmax\(0,1fr\)/);
  assert.match(gameStyles, /\.hud-date time \{ color: #e2d5ad; font: 10px\/1 var\(--mono\);/);
  assert.match(gameStyles, /grid-template-columns: minmax\(0,1fr\); grid-template-rows: auto 90px 106px/);
  click(fakeButton({ action: "onboarding-close" }));
  openWindow("status");
  assert.match(element("#client-window-root").innerHTML, /ROAD RATIONS/);
  assert.doesNotMatch(element("#client-window-root").innerHTML, /STAMINA/);
  click(fakeButton({ action: "close-window", windowClose: "status" }));
  assert.equal(element("#client-window-root").innerHTML, "");
});

test("expanded original map traps focus, closes with Escape and preserves the journey", () => {
  click(fakeButton({ action: "onboarding-close" }));
  const before = savedState();
  const overlayRoot = element("#map-overlay-root");
  const first = element("#maximized-map-close");
  const route = element("#map-route-focus-test");
  const last = element("#maximized-map-footer-close");
  overlayRoot.querySelectorAll = () => [first, route, last];
  overlayRoot.querySelector = (selector) => selector === "#maximized-map-close" ? first : null;
  element("#mini-map-root").querySelector = (selector) => selector === "#map-maximize-button" ? element("#map-maximize-button") : null;

  action("map-maximize");
  assert.match(overlayRoot.innerHTML, /role="dialog" aria-modal="true"/);
  assert.match(overlayRoot.innerHTML, /The Ridgeway/);
  assert.match(overlayRoot.innerHTML, /Mosswind Road/);
  assert.match(overlayRoot.innerHTML, /Amber Quarry/);
  assert.equal(element(".topbar").inert, true);
  assert.equal(element(".game-layout").inert, true);
  assert.equal(document.activeElement, element("#maximized-map-close"));

  document.activeElement = last;
  let prevented = false;
  keyHandlers.at(-1)({ key: "Tab", preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(document.activeElement, first);
  document.activeElement = first;
  prevented = false;
  keyHandlers.at(-1)({ key: "Tab", shiftKey: true, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(document.activeElement, last);

  prevented = false;
  keyHandlers.at(-1)({ key: "Escape", preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(overlayRoot.innerHTML, "");
  assert.equal(element(".topbar").inert, false);
  assert.equal(element(".game-layout").inert, false);
  assert.equal(document.activeElement, element("#map-maximize-button"));
  assert.deepEqual(savedState(), before);
});

test("system window groups visible controls by mode without claiming Xian key bindings", () => {
  click(fakeButton({ action: "onboarding-close" }));
  const before = savedState();
  const progressBefore = { phase: before.phase, day: before.day, coin: before.coin, inventory: before.inventory, party: before.party };

  openWindow("system");
  let html = element("#client-window-root").innerHTML;
  assert.equal((html.match(/class="mode-command-card"/g) || []).length, 3);
  assert.match(html, /Field \/ town/);
  assert.match(html, /Shop/);
  assert.match(html, /Battlefield/);
  assert.match(html, /Move, Attack, Hold, or Stop/);
  assert.match(html, /Xian key mappings and battle timing remain unverified/);
  assert.deepEqual({ phase: savedState().phase, day: savedState().day, coin: savedState().coin, inventory: savedState().inventory, party: savedState().party }, progressBefore);
  action("close-window", { windowClose: "system" });

  click(fakeButton({ languageOption: "id" }));
  openWindow("system");
  html = element("#client-window-root").innerHTML;
  assert.match(html, /Lapangan \/ kota/);
  assert.match(html, /Pilih rute dan berangkat/);
  assert.match(html, /Pilih unit atau kelompok/);
  assert.match(html, /Pemetaan tombol dan waktu pertempuran Xian belum terverifikasi/i);
  assert.match(html, /role="list"/);
  action("close-window", { windowClose: "system" });
  click(fakeButton({ languageOption: "en" }));
});

test("travel, recruitment, trade, battle commands, withdrawal and local saves remain connected", () => {
  click(fakeButton({ action: "onboarding-close" }));
  openWindow("travel");
  assert.match(element("#client-window-root").innerHTML, /World map/);
  assert.match(element("#client-window-root").innerHTML, /Mosswind Road/);
  assert.match(element("#client-window-root").innerHTML, /Amber Quarry/);

  openWindow("character");
  action("hire");
  assert.equal(savedState().party.length, 2);
  assert.equal(savedState().coin, 38);

  openWindow("market");
  assert.equal(document.body.dataset.mode, "shop");
  action("buy", { item: "ration" });
  assert.equal(savedState().inventory.ration, 3);

  openWindow("travel");
  action("start");
  assert.equal(savedState().phase, "battle");
  assert.equal(document.body.dataset.mode, "battlefield");
  const battleHtml = element("#world-content").innerHTML;
  for (const control of ["move", "attack", "hold", "stop", "select-group", "withdraw"]) {
    assert.match(battleHtml, new RegExp('data-action="' + control + '"'));
  }
  assert.match(battleHtml, /data-target="lookout"/);

  action("move");
  assert.match(element("#world-content").innerHTML, /data-action="move-to"/);
  assert.equal(element("#notice").classList.contains("show"), true);
  fireNoticeTimer();
  assert.equal(element("#notice").classList.contains("show"), false);
  click(fakeButton({ action: "move-to", zone: "east" }));
  assert.match(savedState().notice, /repositioned to the east position/);
  assert.equal(element("#notice").classList.contains("show"), true);
  fireNoticeTimer();
  assert.equal(element("#notice").classList.contains("show"), false);

  click(fakeButton({ action: "select-group", group: "rear" }));
  assert.match(element("#world-content").innerHTML, /data-group="rear" class="selected"/);
  assert.equal(element("#notice").classList.contains("show"), false);
  const turn = savedState().battle.turn;
  action("attack");
  assert.equal(savedState().battle.turn, turn + 1);

  action("withdraw");
  assert.equal(savedState().phase, "town");
  assert.equal(savedState().battle, null);
  assert.equal(savedState().day, 2);
  assert.equal(element("#day-count").textContent, "02");
  assert.equal(savedState().lastSettlement.rewardCoin, 0);
  assert.ok(savedState().party.every((unit) => unit.hp > 0));
  assert.equal(document.body.dataset.mode, "field");
});

test("portrait right-click opens selected status without changing the saved journey", () => {
  const before = savedState();
  assert.ok(before.party.some((unit) => unit.id === "scout"));
  const journeyBefore = {
    phase: before.phase,
    day: before.day,
    coin: before.coin,
    completedRoutes: before.completedRoutes,
    routeRuns: before.routeRuns,
    party: before.party,
    inventory: before.inventory
  };
  assert.equal(contextMenu(fakeButton({ unitSelect: "scout" }, { inPortraitRail: true })), true);
  assert.match(element("#client-window-root").innerHTML, /data-window-name="status"/);
  assert.match(element("#client-window-root").innerHTML, /class="status-member selected" data-status-member="scout" data-status-unit-select="scout" aria-label="Select character Tarin Reed" aria-pressed="true"/);
  assert.match(element("#client-window-root").innerHTML, /SELECTED PORTRAIT/);
  assert.match(element("#portrait-rail").innerHTML, /left click: inventory · right click: status/i);
  assert.match(element("#client-window-root").innerHTML, /CHARACTER PROFILE · CURRENT SELECTION/);
  click(fakeButton({ statusUnitSelect: "mara" }));
  assert.match(element("#client-window-root").innerHTML, /class="status-member selected" data-status-member="mara" data-status-unit-select="mara" aria-label="Select character Mara Venn" aria-pressed="true"/);
  const statusOpen = savedState();
  assert.deepEqual({ phase: statusOpen.phase, day: statusOpen.day, coin: statusOpen.coin, completedRoutes: statusOpen.completedRoutes, routeRuns: statusOpen.routeRuns, party: statusOpen.party, inventory: statusOpen.inventory }, journeyBefore);

  click(fakeButton({ unitSelect: "mara" }));
  assert.match(element("#client-window-root").innerHTML, /Inventory · party pack/);
  assert.match(element("#client-window-root").innerHTML, /class="inventory-context-strip"/);
  assert.match(element("#client-window-root").innerHTML, /SELECTED CREW MEMBER/);
  const inventoryOpen = savedState();
  assert.deepEqual({ phase: inventoryOpen.phase, day: inventoryOpen.day, coin: inventoryOpen.coin, completedRoutes: inventoryOpen.completedRoutes, routeRuns: inventoryOpen.routeRuns, party: inventoryOpen.party, inventory: inventoryOpen.inventory }, journeyBefore);
  action("close-window");
  action("close-window");
  assert.equal(element("#client-window-root").innerHTML, "");
});

test("context windows open and close without returning to dashboard pages", () => {
  click(fakeButton({ action: "onboarding-close" }));
  openWindow("inventory");
  assert.match(element("#client-window-root").innerHTML, /Inventory · party pack/);
  assert.match(element("#client-window-root").innerHTML, /Supplies and cargo/);
  openWindow("quest");
  assert.equal((element("#client-window-root").innerHTML.match(/role="dialog"/g) || []).length, 2);
  assert.match(element("#client-window-root").innerHTML, /aria-modal="false"/);
  assert.doesNotMatch(element("#client-window-root").innerHTML, /window-scrim/);
  assert.match(element("#client-window-root").innerHTML, /--window-center-x:37%/);
  assert.match(element("#client-window-root").innerHTML, /--window-center-x:72%/);
  assert.match(gameStyles, /\.client-window-layer\.window-layer-two \.client-window[^}]*width: min\(34%, 520px\)/);
  assert.match(gameStyles, /\.client-window-layer\.window-layer-two \.client-window[^}]*height: min\(60%, 440px\)/);
  assert.ok(element("#client-window-root").innerHTML.indexOf('data-window-name="inventory"') < element("#client-window-root").innerHTML.indexOf('data-window-name="quest"'));
  assert.match(element("#client-window-root").innerHTML, /Quest information/);
  assert.doesNotMatch(element("#client-window-root").innerHTML, /WAYFARER CLIENT WINDOW/);
  assert.match(element("#client-window-root").innerHTML, /The Courier&#39;s Mark/);
  assert.match(element("#client-window-root").innerHTML, /class="quest-journal-layout"/);
  assert.match(element("#client-window-root").innerHTML, /data-action="quest-filter" data-filter="all"[^>]*aria-pressed="true"/);
  assert.match(element("#client-window-root").innerHTML, /data-action="quest-select" data-quest-id="courier-mark"/);
  assert.match(element("#client-window-root").innerHTML, /role="progressbar" aria-label="Step progress"/);
  assert.match(element("#client-window-root").innerHTML, /OPEN ROUTE CHART/);
  click(fakeButton({ action: "quest-select", questId: "quarry-ledger" }));
  assert.match(element("#client-window-root").innerHTML, /data-quest-id="quarry-ledger" aria-pressed="true"/);
  assert.match(element("#client-window-root").innerHTML, /UNLOCKS AFTER/);
  click(fakeButton({ action: "quest-filter", filter: "open" }));
  assert.match(element("#client-window-root").innerHTML, /data-filter="open"[^>]*aria-pressed="true"/);
  assert.doesNotMatch(element("#client-window-root").innerHTML, /data-quest-id="quarry-ledger"/);
  click(fakeButton({ action: "quest-filter", filter: "completed" }));
  assert.match(element("#client-window-root").innerHTML, /No contracts match this filter\./);
  click(fakeButton({ action: "quest-filter", filter: "all" }));
  click(fakeButton({ windowName: "inventory" }));
  assert.ok(element("#client-window-root").innerHTML.indexOf('data-window-name="quest"') < element("#client-window-root").innerHTML.indexOf('data-window-name="inventory"'));
  let prevented = false;
  keyHandlers.at(-1)({ key: "Escape", preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.match(element("#client-window-root").innerHTML, /Quest information/);
  assert.doesNotMatch(element("#client-window-root").innerHTML, /Inventory · party pack/);
  action("close-window");
  assert.equal(element("#client-window-root").innerHTML, "");
  click(fakeButton({ languageOption: "id" }));
  openWindow("quest");
  assert.match(element("#client-window-root").innerHTML, /class="quest-filter-button selected" data-action="quest-filter" data-filter="all"/);
  assert.match(element("#client-window-root").innerHTML, /data-tab="journey"/);
  assert.match(element("#client-window-root").innerHTML, /aria-label="KONTRAK TERBUKA"/);
  click(fakeButton({ action: "quest-filter", filter: "open" }));
  assert.match(element("#client-window-root").innerHTML, /data-filter="open" aria-label="KONTRAK TERBUKA" aria-pressed="true"/);
  action("close-window");
  click(fakeButton({ languageOption: "en" }));
});

test("local chat is explicit and does not change game progression", () => {
  click(fakeButton({ action: "onboarding-close" }));
  const form = {
    id: "local-chat-form",
    querySelector() { return { value: "Ready for the road" }; },
    reset() {}
  };
  let prevented = false;
  submitHandlers.at(-1)({ target: form, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.match(element("#chat-feed").innerHTML, /Ready for the road/);
  assert.equal(savedState().phase, "town");
  assert.match(element("#chat-feed").innerHTML, /local/i);
});

test("context windows move focus on open, active-window change, Escape and close", () => {
  click(fakeButton({ action: "onboarding-close" }));
  const before = savedState();

  openWindow("quest");
  assert.equal(document.activeElement, element('[data-window-name="quest"] .window-close'));
  openWindow("inventory");
  assert.equal(document.activeElement, element('[data-window-name="inventory"] .window-close'));
  click(fakeButton({ windowName: "quest" }));
  assert.equal(document.activeElement, element('[data-window-name="quest"] .window-close'));

  let prevented = false;
  keyHandlers.at(-1)({ key: "Escape", preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.match(element("#client-window-root").innerHTML, /Inventory · party pack/);
  assert.equal(document.activeElement, element('[data-window-name="inventory"] .window-close'));

  action("close-window", { windowClose: "inventory" });
  assert.equal(element("#client-window-root").innerHTML, "");
  assert.equal(document.activeElement, element('#client-menu [data-window="inventory"]'));
  const after = savedState();
  assert.equal(after.day, before.day);
  assert.equal(after.coin, before.coin);
  assert.deepEqual(after.inventory, before.inventory);
  assert.deepEqual(after.party, before.party);
});

test("town hotspots restore focus after Escape and close across rerenders", () => {
  assert.match(gameApp, /data-town-hotspot="travel"/);
  assert.match(gameApp, /data-town-hotspot="market"/);
  click(fakeButton({ action: "onboarding-close" }));
  const before = savedState();
  const progressBefore = {
    phase: before.phase,
    day: before.day,
    coin: before.coin,
    completedRoutes: before.completedRoutes,
    routeRuns: before.routeRuns,
    party: before.party,
    inventory: before.inventory
  };

  for (const name of ["market", "travel"]) {
    const selector = '[data-town-hotspot="' + name + '"]';
    for (const closeMode of ["Escape", "button"]) {
      const opener = townHotspots.get(selector);
      assert.ok(opener?.isConnected, name + " town hotspot is rendered");
      click(opener);
      assert.equal(opener.isConnected, false, "opening replaced the town hotspot node");
      const openRenderHotspot = townHotspots.get(selector);
      assert.ok(openRenderHotspot?.isConnected);
      assert.notEqual(openRenderHotspot, opener);
      assert.equal(document.activeElement, element('[data-window-name="' + name + '"] .window-close'));

      if (closeMode === "Escape") {
        let prevented = false;
        keyHandlers.at(-1)({ key: "Escape", preventDefault() { prevented = true; } });
        assert.equal(prevented, true);
      } else {
        action("close-window", { windowClose: name });
      }

      assert.equal(openRenderHotspot.isConnected, false, "closing replaced the town hotspot node");
      const restoredHotspot = townHotspots.get(selector);
      assert.ok(restoredHotspot?.isConnected);
      assert.notEqual(restoredHotspot, openRenderHotspot);
      assert.equal(document.activeElement, restoredHotspot);
      assert.equal(element("#client-window-root").innerHTML, "");
      const after = savedState();
      assert.deepEqual({
        phase: after.phase,
        day: after.day,
        coin: after.coin,
        completedRoutes: after.completedRoutes,
        routeRuns: after.routeRuns,
        party: after.party,
        inventory: after.inventory
      }, progressBefore);
    }
  }

  const travelSelector = '[data-town-hotspot="travel"]';
  click(townHotspots.get(travelSelector));
  click(fakeButton({ tab: "inventory" }));
  assert.equal(document.activeElement, element('[data-window-name="inventory"] .window-close'));
  keyHandlers.at(-1)({ key: "Escape", preventDefault() {} });
  assert.equal(document.activeElement, element('[data-window-name="travel"] .window-close'));
  keyHandlers.at(-1)({ key: "Escape", preventDefault() {} });
  assert.equal(document.activeElement, townHotspots.get(travelSelector));
});

test("keyboard battle focus follows live controls and yields to terminal results", () => {
  click(fakeButton({ action: "onboarding-close" }));
  assert.equal(savedState().phase, "town");
  assert.ok(savedState().party.some((unit) => unit.id === "scout"));
  assert.ok(savedState().inventory.ration > 0);

  openWindow("travel");
  click(fakeButton({ action: "start" }), 0);
  assert.equal(savedState().phase, "battle");

  const firstTargetSelector = ".battlefield-view .enemy-token:not(:disabled)";
  const targetSelector = (id) => '.battlefield-view [data-target="' + id + '"]';
  const attackSelector = '.battlefield-view [data-action="attack"]';
  let target = battleControls.get(firstTargetSelector);
  assert.ok(target?.isConnected && !target.disabled);
  assert.equal(document.activeElement, target);
  const firstTargetId = target.dataset.target;

  click(target, 0);
  target = battleControls.get(targetSelector(firstTargetId));
  assert.ok(target?.isConnected && !target.disabled);
  assert.equal(document.activeElement, target);

  let attack = battleControls.get(attackSelector);
  assert.ok(attack?.isConnected && !attack.disabled);
  click(attack, 0);
  assert.equal(savedState().phase, "battle");
  const attackAfterFirst = battleControls.get(attackSelector);
  assert.ok(attackAfterFirst?.isConnected && !attackAfterFirst.disabled);
  assert.notEqual(attackAfterFirst, attack);
  assert.equal(document.activeElement, attackAfterFirst);

  click(attackAfterFirst, 0);
  const afterFirstEnemy = savedState();
  assert.equal(afterFirstEnemy.phase, "battle");
  assert.equal(afterFirstEnemy.battle.enemies.find((enemy) => enemy.id === firstTargetId)?.hp, 0);
  const defeatedTarget = battleControls.get(targetSelector(firstTargetId));
  assert.ok(defeatedTarget?.disabled);
  assert.notEqual(document.activeElement, defeatedTarget);
  assert.ok(document.activeElement?.dataset?.target);
  assert.ok(document.activeElement.isConnected && !document.activeElement.disabled);
  assert.notEqual(document.activeElement.dataset.target, firstTargetId);

  const nextTargetId = document.activeElement.dataset.target;
  click(document.activeElement, 0);
  target = battleControls.get(targetSelector(nextTargetId));
  assert.ok(target?.isConnected && !target.disabled);
  assert.equal(document.activeElement, target);

  click(fakeButton({ tab: "inventory" }));
  const dialogFocus = element('[data-window-name="inventory"] .window-close');
  assert.equal(document.activeElement, dialogFocus);
  const backgroundTarget = battleControls.get(targetSelector(nextTargetId));
  click(backgroundTarget, 0, { focus: false });
  assert.equal(document.activeElement, dialogFocus);
  action("close-window", { windowClose: "inventory" });

  let attacks = 0;
  while (savedState().phase === "battle" && attacks < 6) {
    attack = battleControls.get(attackSelector);
    if (!attack || attack.disabled) {
      target = battleControls.get(firstTargetSelector);
      assert.ok(target?.isConnected && !target.disabled);
      click(target, 0);
      attack = battleControls.get(attackSelector);
    }
    assert.ok(attack?.isConnected && !attack.disabled);
    click(attack, 0);
    attacks += 1;
    if (savedState().phase === "battle") {
      assert.ok(document.activeElement?.isConnected);
      assert.equal(document.activeElement.disabled, false);
      assert.ok(
        document.activeElement === battleControls.get(attackSelector) ||
        document.activeElement === battleControls.get(firstTargetSelector)
      );
    }
  }
  assert.ok(["victory", "defeat"].includes(savedState().phase));
  assert.match(element("#client-window-root").innerHTML, /data-window-name="results"/);
  assert.equal(document.activeElement, element('[data-window-name="results"] .window-titlebar h2'));
});


test("victory and defeat exits clear results and restore keyboard focus to the route steward", async () => {
  click(fakeButton({ action: "onboarding-close" }));
  click(fakeButton({ action: "reset" }));
  click(fakeButton({ action: "onboarding-close" }));
  openWindow("character");
  action("hire");
  action("close-window", { windowClose: "character" });
  openWindow("travel");
  action("start");

  const battleState = savedState();
  assert.equal(battleState.phase, "battle");
  const travelSelector = '[data-town-hotspot="travel"]';

  for (const { phase, actionName } of [
    { phase: "victory", actionName: "return-town" },
    { phase: "defeat", actionName: "recover" }
  ]) {
    for (const activation of ["keyboard", "pointer"]) {
      const resultState = JSON.parse(JSON.stringify(battleState));
      resultState.phase = phase;
      storage.set("wayfarers-ledger:v5:save", JSON.stringify(resultState));
      await import("../game/app.mjs?results-exit-" + phase + "-" + activation);

      const resultHtml = element("#client-window-root").innerHTML;
      assert.equal(savedState().phase, phase);
      assert.match(resultHtml, /data-window-name="results"/);
      assert.match(resultHtml, new RegExp('data-action="' + actionName + '"'));

      const pointerFocusSentinel = { marker: "keep pointer focus" };
      if (activation === "pointer") document.activeElement = pointerFocusSentinel;
      click(
        fakeButton({ action: actionName }),
        activation === "keyboard" ? 0 : 1,
        { focus: activation === "keyboard" }
      );

      const returned = savedState();
      assert.equal(returned.phase, "town");
      assert.equal(returned.day, resultState.day + 1);
      assert.equal(returned.battle, null);
      assert.equal(element("#client-window-root").innerHTML, "");
      assert.equal(document.body.dataset.mode, "field");

      if (activation === "keyboard") {
        const routeHotspot = townHotspots.get(travelSelector);
        assert.ok(routeHotspot?.isConnected);
        assert.equal(document.activeElement, routeHotspot);
      } else {
        assert.equal(document.activeElement, pointerFocusSentinel);
      }
    }
  }
});


test("reload clears a stale saved toast without changing journey progress", async () => {
  const prior = savedState();
  prior.day = 5;
  prior.coin = 102;
  prior.notice = "Old sale notification";
  storage.set("wayfarers-ledger:v5:save", JSON.stringify(prior));

  await import("../game/app.mjs?stale-notice-reload-test");

  assert.equal(savedState().day, 5);
  assert.equal(savedState().coin, 102);
  assert.equal(savedState().notice, null);
  assert.equal(element("#notice").textContent, "");
  assert.equal(element("#notice").classList.contains("show"), false);
});

test("town keyboard trade and hiring retain focus while pointer purchases do not force it", () => {
  click(fakeButton({ action: "onboarding-close" }));
  click(fakeButton({ action: "reset" }));
  click(fakeButton({ action: "onboarding-close" }));

  const initial = savedState();
  assert.equal(initial.phase, "town");
  assert.equal(initial.coin, 60);
  assert.equal(initial.inventory.ration, 2);
  assert.equal(initial.inventory.tonic, 1);
  assert.equal(initial.party.length, 1);

  const marketSelector = '.client-window.window-active[data-window-name="market"]';
  const actionButton = (dialog, actionName, itemId) =>
    dialog.controls.find((candidate) =>
      candidate.dataset.action === actionName && candidate.dataset.item === itemId
    );

  openWindow("market");
  let market = townActionWindows.get(marketSelector);
  let buy = actionButton(market, "buy", "ration");
  assert.ok(buy?.isConnected && !buy.disabled);
  click(buy, 0);

  assert.equal(savedState().coin, 54);
  assert.equal(savedState().inventory.ration, 3);
  market = townActionWindows.get(marketSelector);
  let replacement = actionButton(market, "buy", "ration");
  assert.ok(replacement?.isConnected && !replacement.disabled);
  assert.notEqual(replacement, buy);
  assert.equal(document.activeElement, replacement);

  buy = replacement;
  click(buy, 0);
  assert.equal(savedState().coin, 48);
  assert.equal(savedState().inventory.ration, 4);
  market = townActionWindows.get(marketSelector);
  replacement = actionButton(market, "buy", "ration");
  assert.ok(replacement?.isConnected && !replacement.disabled);
  assert.notEqual(replacement, buy);
  assert.equal(document.activeElement, replacement);

  const sellTonic = actionButton(market, "sell", "tonic");
  assert.ok(sellTonic?.isConnected && !sellTonic.disabled);
  click(sellTonic, 0);
  assert.equal(savedState().coin, 55);
  assert.equal(savedState().inventory.tonic, 0);
  market = townActionWindows.get(marketSelector);
  const disabledSell = actionButton(market, "sell", "tonic");
  assert.ok(disabledSell?.isConnected && disabledSell.disabled);
  assert.equal(sellTonic.isConnected, false);
  assert.equal(document.activeElement, market.closeButton);
  assert.equal(market.dataset.windowName, "market");
  assert.ok(market.closeButton.isConnected && !market.closeButton.disabled);

  openWindow("character");
  const characterSelector = '.client-window.window-active[data-window-name="character"]';
  let character = townActionWindows.get(characterSelector);
  const hire = actionButton(character, "hire", undefined);
  assert.ok(hire?.isConnected && !hire.disabled);
  click(hire, 0);
  assert.equal(savedState().coin, 33);
  assert.equal(savedState().party.length, 2);
  assert.ok(savedState().party.some((member) => member.id === "scout"));
  character = townActionWindows.get(characterSelector);
  const unavailableHire = actionButton(character, "hire", undefined);
  assert.ok(unavailableHire?.isConnected && unavailableHire.disabled);
  assert.equal(document.activeElement, character.closeButton);
  assert.equal(character.dataset.windowName, "character");
  assert.ok(character.closeButton.isConnected && !character.closeButton.disabled);

  openWindow("market");
  market = townActionWindows.get(marketSelector);
  const pointerFocusSentinel = { marker: "keep pointer focus" };
  document.activeElement = pointerFocusSentinel;
  const pointerBuy = actionButton(market, "buy", "ration");
  assert.ok(pointerBuy?.isConnected && !pointerBuy.disabled);
  click(pointerBuy, 1, { focus: false });
  assert.equal(savedState().coin, 27);
  assert.equal(savedState().inventory.ration, 5);
  market = townActionWindows.get(marketSelector);
  assert.equal(document.activeElement, pointerFocusSentinel);
  assert.equal(market.controls.some((control) => control.focusCalls > 0), false);
  assert.equal(market.closeButton.focusCalls, 0);
});

test("result outcome copy describes the focused title without duplicating the dialog description", async () => {
  click(fakeButton({ action: "onboarding-close" }));
  click(fakeButton({ action: "reset" }));
  click(fakeButton({ action: "onboarding-close" }));
  openWindow("character");
  action("hire");
  action("close-window", { windowClose: "character" });
  openWindow("travel");
  click(fakeButton({ action: "start" }), 0);

  const battleState = savedState();
  assert.equal(battleState.phase, "battle");

  for (const language of ["en", "id"]) {
    for (const phase of ["victory", "defeat"]) {
      const resultState = JSON.parse(JSON.stringify(battleState));
      resultState.phase = phase;
      resultState.language = language;
      storage.set("wayfarers-ledger:v5:save", JSON.stringify(resultState));

      await import("../game/app.mjs?result-copy-" + language + "-" + phase);

      const html = element("#client-window-root").innerHTML;
      const dialog = html.match(
        /<section class="client-window [^"]*" data-window-name="results"[^>]*>/
      )?.[0];
      const title = html.match(
        /<h2 id="client-window-title-results"[^>]*>/
      )?.[0];
      const summary = html.match(
        /<p id="results-outcome-copy">([^<]+)<\/p>/
      )?.[1];
      const actionName = phase === "victory" ? "return-town" : "recover";
      const button = html.match(
        /<button class="primary-button" type="button" data-action="(?:return-town|recover)">[\s\S]*?<\/button>/
      )?.[0];

      assert.ok(dialog);
      assert.match(dialog, /aria-modal="false"/);
      assert.match(dialog, /aria-labelledby="client-window-title-results"/);
      assert.doesNotMatch(dialog, /aria-describedby=/);
      assert.ok(title);
      assert.match(title, /aria-describedby="results-outcome-copy"/);
      assert.ok(summary?.trim());
      assert.equal((html.match(/\bid="results-outcome-copy"/g) || []).length, 1);
      assert.ok(button);
      assert.match(button, new RegExp('data-action="' + actionName + '"'));
      assert.match(button, /<b aria-hidden="true">→<\/b>/);
      assert.equal(document.documentElement.lang, language);
    }
  }
});
