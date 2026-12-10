# North Fork Mono Casino Nights - privacy & support site

One static page for GitHub Pages. No build step, no dependencies.

## Publish

1. Create a public repo (for example `casino-nights-privacy`).
2. Copy everything in this folder into the repo root and push.
3. GitHub → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main` / `(root)`.
4. The page appears at `https://<user>.github.io/<repo>/` after about a minute.
5. Paste that URL into App Store Connect as both the **Privacy Policy URL** and the **Support URL**.

## Files

```
index.html              the whole page
style.css               styles
script.js               animations, copy-to-clipboard, scroll spy
assets/icon.svg         app mark (source)
assets/icon-1024.png    icon for the App Store listing, if you want it
assets/icon-180.png     apple-touch-icon
assets/favicon-64.png   favicon
assets/screens/*.jpg    five in-app screens, rectified from the mockups
.nojekyll               stops GitHub from running Jekyll
```

## Changing the app name

The name appears in `index.html` only — `<title>`, the two `.brand` blocks,
the Open Graph tags and section 05 of the policy. Find & replace
`North Fork Mono Casino Nights`and you are done.

## Before you submit — check the policy against the real build

The policy states that the app has **no analytics, no advertising SDK, no
attribution SDK, no crash reporting and no network calls**, and that the App
Store privacy label is *Data Not Collected*.

If the shipping build contains Firebase, Apphud, AdMob, remote config, or any
other SDK that phones home, section 02 and section 06 must be rewritten before
you publish the page, and the App Store privacy label has to match. Wrong
answers there are a 2.1 / 5.1.1 rejection.
