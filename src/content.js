(() => {
  const api = globalThis.browser ?? chrome;
  if (globalThis.stillfeedLoaded) return;
  globalThis.stillfeedLoaded = true;
  // on mac, gecko can deliver option-shift-s as an accented letter instead of a command.
  if (api.runtime.getBrowserInfo && navigator.platform.startsWith("Mac")) {
    window.addEventListener("keydown", (event) => {
      if (
        event.code !== "KeyS" ||
        !event.altKey ||
        !event.shiftKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.key.toLowerCase() === "s" ||
        !event.isTrusted ||
        event.repeat ||
        event.isComposing
      )
        return;
      const target = event.composedPath()[0];
      if (
        target.isContentEditable ||
        target.closest?.("input, textarea, select, [role=textbox]")
      )
        return;
      api.runtime.sendMessage({ type: "optionShortcut" }).catch(() => {});
    });
  }
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(
    ":root, :fullscreen, :modal, :popover-open { filter: grayscale(1) !important; }",
  );
  function paint(gray) {
    const sheets = document.adoptedStyleSheets;
    if (gray && !sheets.includes(sheet)) sheets.push(sheet);
    if (!gray && sheets.includes(sheet))
      sheets.splice(sheets.indexOf(sheet), 1);
  }
  let revision = 0;
  function load() {
    const ticket = ++revision;
    api.runtime
      .sendMessage({ type: "load" })
      .then((state) => {
        if (ticket === revision && state && !state.error) paint(state.gray);
      })
      .catch(() => {});
  }
  api.runtime.onMessage.addListener((msg) => {
    if (
      msg.type === "paint" &&
      (!msg.hostname || msg.hostname === location.hostname)
    ) {
      revision++;
      paint(msg.gray);
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) load();
  });
  load();
})();
