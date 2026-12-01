Vehicle damage inspection
=========================

Version 3, made with Web App Builder 120126.1654.

What is in this folder
- index.html, app.js, runtime.js, runtime.css: the app
- manifest.webmanifest and icons: let people add it to the home screen
- sw.js: keeps a copy on the device so it opens with no signal
- app.json: the app file; open it in Web App Builder to change the app

Putting it online
1. Upload everything in this folder, as it is, to any web host that serves plain files over https,
   for example GitHub Pages, Netlify, Cloudflare Pages, Azure Static Web Apps or your own server.
2. Open the address on a phone or tablet and choose Add to Home Screen (Safari) or Install (Chrome, Edge).
3. To update the app, export again and upload the new files over the old ones. Devices pick up the
   new version the next time they open it with a signal and show a Reload button.

Installing and working offline need https. Opening index.html straight from a disk works for a quick look,
but it won't install or cache itself.

Where records go
Records stay on each device.
Records made with no signal wait in the outbox and are sent when the device is back online.

No secret keys are in these files. Keep any secret on your server or a proxy, never in the app.
