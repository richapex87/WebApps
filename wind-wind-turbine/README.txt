Wind Turbine Inspection
=======================

Version 3, made with the Transform App Builder 122326.1619.

What is in this folder
- index.html, app.js, runtime.js, runtime.css: the app (app.js holds the form, its TPL and the settings)
- manifest.webmanifest and icons: let people add it to the home screen
- sw.js: keeps a copy on the device so it opens with no signal
- form.json: the form as a Transform JSON, with its TPL
- builder-file.json: open it in the Transform App Builder with Open > Recover from a file to keep working on this app

Putting it online
1. On Windows, right-click the zip, choose Properties, tick Unblock and press OK, then Extract All. Otherwise Windows can block the .js files.
2. Upload everything in this folder, as it is, to any web host that serves plain files over https, for example GitHub Pages, Netlify or Cloudflare Pages.
3. Open the address on a phone or tablet and choose Add to Home Screen or Install.
4. To update it, export again and upload the new files over the old ones. Devices pick up the new version the next time they open it online.

Records
- Drafts and records waiting to send stay on the device until they are sent. With no signal they wait and go out when the device is back online.
- Records stay on each device. People can download them from the home screen.

Keys
- No AI key is in this app. The TPL keeps PASTE_YOUR_AI_KEY_HERE; send AI calls through a proxy that holds the key.

Works differently from Transform
- The TPL has PASTE_YOUR_AI_KEY_HERE where the AI key goes, and the web app keeps it that way. AI calls work only through a proxy that holds the key; set a Proxy URL in App settings.
- Photos are made smaller (1600 px) and kept with the record. Audio keeps the browser's format (WebM on most phones, MP4 on iPhone).
