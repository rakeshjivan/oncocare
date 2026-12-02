# Breast Cancer and Oral Care

A variant of [Mouthkind](https://github.com/rakeshjivan/Mouthkind) for people having breast cancer treatment.
The same engine, Shop, tracker and clinician plan; the welcome, treatment question, set-up order,
What to expect, Learn and the clinician view are written for breast cancer treatment.

- Breast-only code sits behind `BREAST` in `src/variant.js`; breast content is in `src/data/breast.js`.
- Shared improvements come across from Mouthkind with `git fetch mouthkind && git merge mouthkind/main`
  (the `mouthkind` remote is fetch-only; nothing is ever pushed to Mouthkind from here).
- Data is stored on the device under its own prefix (`bco:`), separate from Mouthkind.
- `npm test` runs the rules; `npm run build` builds the site. Pushing to `main` publishes it to GitHub Pages.
