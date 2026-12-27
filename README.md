# Lifty

A workout tracker that shows the plates to load on each side of the bar. It works offline and needs no account.

## Use it

Open the site on your phone, then add it to your home screen before you start logging.

- iPhone: in Safari, tap Share, then Add to Home Screen.
- Android: in Chrome, open the menu, then tap Install app or Add to Home screen.

Everything you log stays on that phone. Use Settings, Back up everything, to keep a copy somewhere else.

## Change it

There is no build step. The whole app is `index.html`; `sw.js` makes it work offline. If you add a file the app needs, list it in `sw.js`.

To run it on your computer:

```
python3 -m http.server
```

The typeface is Archivo, under the SIL Open Font License (`archivo-license.txt`).
