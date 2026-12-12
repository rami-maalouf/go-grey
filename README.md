# Go Gray

Turn the websites you choose grayscale, including their photos and in-page videos. Instagram, X (including twitter.com), and LinkedIn start enabled. Add YouTube or any other regular website from the toolbar. Everything runs locally.

[Website](https://gogray.orbitlabs.studio/) · [Release downloads](https://github.com/rami-maalouf/go-grey/releases) · [Privacy](https://gogray.orbitlabs.studio/privacy.html)

## Using Go Gray

Press **Option+Shift+W** on Mac or **Alt+Shift+W** on Windows and Linux to add the website you're visiting. This works like **Add [domain]** in the toolbar popup. Grant access if prompted. The site and its subdomains turn gray across open tabs and future visits. Pressing the shortcut again leaves the saved settings alone.

Use the site list in the popup to change a site's default across open tabs. **Manage sites** lets you type a different address or remove an added site.

Press **Option+Shift+S** on Mac or **Alt+Shift+S** on Windows and Linux to toggle **Grayscale this tab** without opening the popup. Other tabs and the site's saved default stay unchanged. Choose **Use site default** in the popup to clear the override.

On Mac, if Zen or Firefox types punctuation for **Option+Shift+W**, use **Control+Shift+W**. If **Manage sites** opens with the domain filled in, choose **Add site** to finish. For **Option+Shift+S**, Go Gray also recognizes the accented character outside text fields on pages it can already access. On a new site, you can use the popup switch once. Change shortcuts in **Manage Extension Shortcuts** under `about:addons` or at `chrome://extensions/shortcuts` in Chrome.

**Pause all sites** restores color everywhere for 2, 5, or 10 minutes. During a pause, the tab toggle is inactive. You can still add a site, and it turns gray when the pause ends. Choose **Resume grayscale** to end a pause early.

The browser applies a CSS filter to the document, including in-page video and fullscreen content. There is no frame-by-frame processing, DOM scanning, or polling. Separate picture-in-picture windows, external players, and browser-protected pages are outside the page filter.

## Build and try it

From the repository root, run `bun build.js` with Bun and the `zip` command installed. No dependency installation is necessary. The build generates the two browser manifests, copies the readable HTML, CSS, JavaScript, and icons into separate directories, then creates one ZIP per browser.

| Browser | Local installation |
| --- | --- |
| Chrome 123+ | Open `chrome://extensions`, enable **Developer mode**, select **Load unpacked**, and choose `dist/chrome/`. |
| Firefox 142+ or compatible Zen | Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `dist/firefox/manifest.json`. The temporary installation ends when you restart the browser. |

For a release ZIP, extract it first and use the extracted folder in place of the build directory above. An ordinary persistent Firefox or Zen installation requires a Mozilla-signed build. Reload any site that was already open during installation.

## Store submission

The build produces `dist/go-gray-chrome-1.4.7.zip` and `dist/go-gray-firefox-1.4.7.zip`. Both have their browser-specific `manifest.json` at the archive root. The submission kit includes listing copy, URLs, permission explanations, review steps, and image filenames. [Store submission kit](store/listing.md)
