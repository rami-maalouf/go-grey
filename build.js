import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { $ } from "bun";
import vm from "node:vm";
const matches = vm.runInNewContext(
  (await Bun.file("src/sites.js").text()) +
    "\nsites.flatMap(site => site.domains.map(originFor))",
);
const icons = Object.fromEntries(
  [16, 32, 48, 96, 128].map((size) => [size, "icons/" + size + ".png"]),
);
for (const target of ["chrome", "firefox"]) {
  const dir = "dist/" + target;
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  await cp("src", dir, { recursive: true });
  const manifest = {
    manifest_version: 3,
    name: "Go Gray",
    version: "1.4.7",
    description:
      "Turn any chosen site grayscale, including videos. Start with Instagram, X, and LinkedIn, then add your own sites.",
    homepage_url: "https://gogray.orbitlabs.studio/",
    permissions: ["storage", "alarms", "scripting", "activeTab"],
    host_permissions: matches,
    optional_host_permissions: ["*://*/*"],
    commands: {
      "toggle-tab-grayscale": {
        suggested_key: { default: "Alt+Shift+S" },
        description: "Toggle grayscale for the current tab",
      },
      "add-current-site": {
        suggested_key: { default: "Alt+Shift+W" },
        description: "Add the current website to grayscale sites",
      },
      // some mac keyboard layouts send punctuation instead of the option shortcut in gecko.
      ...(target === "firefox" && {
        "add-current-site-mac": {
          suggested_key: { mac: "MacCtrl+Shift+W" },
          description: "Add the current website (alternate Mac shortcut)",
        },
      }),
    },
    options_ui: { page: "manage.html", open_in_tab: true },
    icons,
    action: {
      default_popup: "popup.html",
      default_icon: icons,
      default_title: "Go Gray",
    },
    content_scripts: [
      { matches, js: ["content.js"], run_at: "document_start" },
    ],
    ...(target === "chrome"
      ? {
          minimum_chrome_version: "123",
          background: { service_worker: "background.js" },
        }
      : {
          background: { scripts: ["sites.js", "background.js"] },
          browser_specific_settings: {
            gecko: {
              id: "stillfeed@ramimaalouf.com",
              strict_min_version: "142.0",
              data_collection_permissions: { required: ["none"] },
            },
          },
        }),
  };
  await writeFile(
    dir + "/manifest.json",
    JSON.stringify(manifest, null, 2) + "\n",
  );
  const archive = `go-gray-${target}-${manifest.version}.zip`;
  await rm("dist/" + archive, { force: true });
  await $`zip -Xqr ${"../" + archive} .`.cwd(dir);
}
