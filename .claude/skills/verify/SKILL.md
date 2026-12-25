---
name: verify
description: Check a change to this website by building it and opening every page in a real browser, on phone and desktop. Use before committing or shipping any change that affects what the site shows or does, but not for edits to repo-only docs.
user-invocable: true
---

Run everything from the repo root. Do not push to test something: a push to `master` deploys the live site.

1. **Build** the way CI does (`.github/workflows/jekyll.yml`):

   ```bash
   bundle check || bundle install
   JEKYLL_ENV=production bundle exec jekyll build
   mkdir -p _site/learn-german/_expo && cp -R learn-german/_expo/* _site/learn-german/_expo/
   ```

   If you changed `assets/js/_main.js` or `assets/js/plugins/`, first run `npm install && npm run build:js`; pages only load `main.min.js`.

2. **Check every page** (well under a minute):

   ```bash
   node .claude/skills/verify/check-site.js
   ```

   It reports script errors, missing files, broken internal links and images, blank pages, and content wider than the screen. Add `--dark` if you touched colours or styles, and `--only /phd/` to recheck one page.

3. **If you touched a trip app** (`ausflug-*`), run its own checks from inside its folder: `node tools/check-i18n.js`, and in `ausflug-prag` also `node tools/check-journey.js`.

4. **Look at it.** Open the phone and desktop screenshots of the pages you changed (the script prints the folder). Look for cut-off text, overlaps, poor contrast and anything that does not match what was asked.

5. **Try to break what you changed.** Use it in the browser with a short Playwright script: click it, click it twice, reload, go back, switch the theme or language, use a very long text or a narrow 320px screen. The script in step 2 only loads pages, so it cannot tell you whether a button works.

6. **Fix and repeat** from step 1 until your change is clean. Problems on pages your change does not affect were probably there before: report them, but do not fix them unasked.

7. **Say what you ran and what it showed**, including anything you could not check. If the site did not build, give the error.

"Last updated" dates are wrong in a shallow clone; that is not a bug.
