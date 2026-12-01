# @astlide/astro

## 3.2.0

### Minor Changes

- [#503](https://github.com/r-hashi01/astlide/pull/503) [`34eee61`](https://github.com/r-hashi01/astlide/commit/34eee61157acde3cb4ba72c6639c43ae62ec94ba) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Add `lang` to a deck's `_config.json` (such as `"ja"`, `"ko"`, `"zh-CN"` or `"zh-TW"`). The deck's pages use it as `<html lang>` (`"en"` when it's not set). With a PowerPoint template as the theme, Japanese, Chinese and Korean text now uses the template's font for that language, in the browser and in the exported PPTX, when the template names fonts per language (as PowerPoint's own templates do).

### Patch Changes

- [#497](https://github.com/r-hashi01/astlide/pull/497) [`8207d8a`](https://github.com/r-hashi01/astlide/commit/8207d8a58c077be3e974adef0afcedf73be569a0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Embedded decks (`<DeckEmbed>` / `<astlide-deck>`) no longer crash the tab in Chromium 159 when you move on while a slide is still animating, for example right after a slide loads.
- Updated dependencies [[`34eee61`](https://github.com/r-hashi01/astlide/commit/34eee61157acde3cb4ba72c6639c43ae62ec94ba), [`8400ddf`](https://github.com/r-hashi01/astlide/commit/8400ddf4951f16a0da176f88e1b326a8d5fd6757)]:
  - @astlide/core@3.2.0

## 3.1.1

### Patch Changes

- [#484](https://github.com/r-hashi01/astlide/pull/484) [`6145388`](https://github.com/r-hashi01/astlide/commit/614538835a26b39421d4d1719327d538bd5ec901) Thanks [@r-hashi01](https://github.com/r-hashi01)! - `@astlide/astro` declares `htmlparser2`, which it imports: package managers that don't hoist dependencies (pnpm, bun's isolated installs) could fail to load the integration.

- [#483](https://github.com/r-hashi01/astlide/pull/483) [`269ef0e`](https://github.com/r-hashi01/astlide/commit/269ef0eb1e1279c3ea4a45130efd64f71dab56f5) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Works with Astro 7.4.11, which moved its island scripts to `@astrojs/runtime`: the integration no longer fails to load with `Cannot find module 'astro/runtime/client/idle.prebuilt.js'`. It now finds those scripts wherever the installed Astro keeps them.

- [#479](https://github.com/r-hashi01/astlide/pull/479) [`96be85e`](https://github.com/r-hashi01/astlide/commit/96be85eb9e4a24e90b092d686ebac2f6362b9ff0) Thanks [@r-hashi01](https://github.com/r-hashi01)! - A deck folder named with `#`, `?` or `%` stops the build with an error naming it (it used to fail with a file-not-found or an Astro module error). Other names are encoded in the deck index's links and in hidden slides' redirects (`/q%203/1/` for a folder `q 3`).

- [#453](https://github.com/r-hashi01/astlide/pull/453) [`4a03f66`](https://github.com/r-hashi01/astlide/commit/4a03f664ecf97ffd4c0a6df1f87a3af65888ab77) Thanks [@r-hashi01](https://github.com/r-hashi01)! - The deck index shows each deck's `date` as written (`Jan 15, 2024` for `"2024-01-15"`), whatever the timezone and language of the machine that builds the site. It used to show the day before when built west of UTC.

- [#477](https://github.com/r-hashi01/astlide/pull/477) [`c65bd0d`](https://github.com/r-hashi01/astlide/commit/c65bd0d9ca5a175f918e734d35c3f22738a22e85) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Two slide files whose names differ only in extension (`03-intro.md` and `03-intro.html`) are an error naming them, in every framework. The Astro loader used to show one of them and drop the other without a word, while React / Vue / Next / Nuxt showed both; removing one in `astro dev` could also hide the other.
- Updated dependencies [[`748a0b0`](https://github.com/r-hashi01/astlide/commit/748a0b008a8b1404ef60533bc566b254ab50f69e), [`a44ddb8`](https://github.com/r-hashi01/astlide/commit/a44ddb8df60e85be613c318d907554938f486fbb), [`786ee54`](https://github.com/r-hashi01/astlide/commit/786ee54e2709e6a305b3e810e6a38ea012d84c73), [`8f0d79d`](https://github.com/r-hashi01/astlide/commit/8f0d79d29a932e3a0a5380ef5b652246823767df), [`346054c`](https://github.com/r-hashi01/astlide/commit/346054ccff9accccbc1150d1b7dfa00908e4dcc6), [`e605bf6`](https://github.com/r-hashi01/astlide/commit/e605bf62c428733cedce903f4eb92339192544cd), [`e332e68`](https://github.com/r-hashi01/astlide/commit/e332e688a0b8bed85f78d874d77e9eb9edb64f9f), [`1c52e9e`](https://github.com/r-hashi01/astlide/commit/1c52e9e7520a8796251220f4099b7714e1a23159), [`c3fde1c`](https://github.com/r-hashi01/astlide/commit/c3fde1cd4616137430a327083ec03e6386f9e9d7), [`8a3883b`](https://github.com/r-hashi01/astlide/commit/8a3883bc9a839db9c2c2f59f187227447c30e47c), [`f60f70f`](https://github.com/r-hashi01/astlide/commit/f60f70f8d63a5a41fc124bc84763782d2ff2e94f), [`ee0510b`](https://github.com/r-hashi01/astlide/commit/ee0510bc564b28674db46b258b76614bcca97263), [`c3908f2`](https://github.com/r-hashi01/astlide/commit/c3908f28467762d5163071426379a71d830bc4b7), [`049ec05`](https://github.com/r-hashi01/astlide/commit/049ec05c8ec3c3ecf1da9128264c16aa363c6f83), [`6dd0f31`](https://github.com/r-hashi01/astlide/commit/6dd0f31fb6905918c054a0db4f9bc924bf806035), [`da197f7`](https://github.com/r-hashi01/astlide/commit/da197f733f5f851d397a450493e52a636ad7362b), [`e35df10`](https://github.com/r-hashi01/astlide/commit/e35df107dcddb6c72115890a242b68405e5f3204), [`037f939`](https://github.com/r-hashi01/astlide/commit/037f939a6250eec66bf53701f056259fca84cc05), [`749db0d`](https://github.com/r-hashi01/astlide/commit/749db0d6ece13ddac1b40aeac8693dda2d8fd04b), [`73bb40b`](https://github.com/r-hashi01/astlide/commit/73bb40bdd737acf1f27198d1bb4d2af9325b6df1), [`c65bd0d`](https://github.com/r-hashi01/astlide/commit/c65bd0d9ca5a175f918e734d35c3f22738a22e85), [`f0e6d7b`](https://github.com/r-hashi01/astlide/commit/f0e6d7b4e1bab82c6f8a4ce1f831a8498c46c4bc), [`19c8911`](https://github.com/r-hashi01/astlide/commit/19c8911cc88f0cafe55c6c517c16ad747b4e1398), [`32e082a`](https://github.com/r-hashi01/astlide/commit/32e082ab406e9fab76af3c4e3da497997e1d6557)]:
  - @astlide/core@3.1.1

## 3.1.0

### Minor Changes

- [#405](https://github.com/r-hashi01/astlide/pull/405) [`9571255`](https://github.com/r-hashi01/astlide/commit/9571255ed88caca288396b3c21e4e7c84358ea8c) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Share pictures for decks: `ogImage` in `_config.json` (an absolute URL, or a path from the site root) becomes the slide pages' `og:image` and `twitter:image`, with a large Twitter / X card. Pages of decks without one get a summary card.

### Patch Changes

- [#407](https://github.com/r-hashi01/astlide/pull/407) [`930cbce`](https://github.com/r-hashi01/astlide/commit/930cbcecfa0b3504e5991d7ee0fd2d8f2c598dfc) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Astro builds read each deck's `_config.json` from where its slides are, so a custom `srcDir`, the loader's `base`, or running `astro build --root` from another folder no longer drops the decks' titles and themes (or fails on the deck index). `@astlide/core/deck/files` exports `readDeckConfig()`.

- [#395](https://github.com/r-hashi01/astlide/pull/395) [`91c5b77`](https://github.com/r-hashi01/astlide/commit/91c5b77060728969cc9107eb64bfb1b0d339fff6) Thanks [@r-hashi01](https://github.com/r-hashi01)! - The deck loader skips Office lock files (`~$talk.html`) for every slide format, as the deck reader does. `@astlide/core/deck/files` has `DECKS_DIR`, `decksDir()`, `decksDirIn()`, `filesIn()` and `pptxSlideId()`.

- [#325](https://github.com/r-hashi01/astlide/pull/325) [`a790f15`](https://github.com/r-hashi01/astlide/commit/a790f1540852d8f8a769637ff5cff894fda932d2) Thanks [@r-hashi01](https://github.com/r-hashi01)! - `@astlide/core/runtime/page` exports `slideUrl()`, `slideNeighbours()` and `noNotesText()`: a slide page's URL, its previous / next / first / last slides and the "no notes" text, computed one way for Astro, React, Vue, Next, Nuxt and the runtime. Astro slide pages now encode the deck name in their toolbar and presenter links, as the runtime already did.

- [#381](https://github.com/r-hashi01/astlide/pull/381) [`ac07bef`](https://github.com/r-hashi01/astlide/commit/ac07beff592926113a0f4b2d791f6cd46c669219) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Next.js and Nuxt: the toolbar's PDF download works, and with a base path or trailing slashes it captures the right print view. In Next.js, a deck whose name has a `%` no longer breaks the build. Nuxt has a `trailingSlash` option.

- [#345](https://github.com/r-hashi01/astlide/pull/345) [`d76b3b7`](https://github.com/r-hashi01/astlide/commit/d76b3b79346070ca434bd3afb5d253f4429fbd80) Thanks [@r-hashi01](https://github.com/r-hashi01)! - The toolbar's PDF download no longer draws each slide's text twice, and keeps Japanese text: `@astlide/crispdf` 0.0.3 captures the print view in its own document, and the deck page's CSP lets it fetch fonts from Google Fonts. Text no font can draw stays in the image instead of disappearing.

- [#335](https://github.com/r-hashi01/astlide/pull/335) [`9975d94`](https://github.com/r-hashi01/astlide/commit/9975d94cee159eeb017d60d3c44d6341749dc4bd) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Astlide's reset and element styles, and the deck page's `html, body` rules, now apply only on Astlide's pages (a deck, the print view, the deck index). In Next.js and Nuxt apps they no longer reach the app's other pages, which can scroll again. Animation keyframes are renamed with an `astlide-` prefix.

  The utility classes `text-primary`, `text-secondary`, `text-accent`, `text-muted`, `bg-primary`, `bg-muted`, `text-center`, `text-left`, `text-right`, `mt-1`, `mt-2`, `mt-4`, `mb-1`, `mb-2` and `mb-4` are deprecated and will be removed in the next major version; the build warns when a slide's `class` uses one. `text-light` and `text-dark` stay.

- [#382](https://github.com/r-hashi01/astlide/pull/382) [`3433e65`](https://github.com/r-hashi01/astlide/commit/3433e659a38cf387956fd66c47d156ba2ac89461) Thanks [@r-hashi01](https://github.com/r-hashi01)! - The `slideScripts` option belongs to its own Astro config: two configs in one process no longer share whichever was created last. `renderDeck` takes a `slideScripts` option. `setSlideScripts()` and `slideScriptsKept()` are gone from `@astlide/core/utils/slide-scripts`.

- [#383](https://github.com/r-hashi01/astlide/pull/383) [`a0c4b1d`](https://github.com/r-hashi01/astlide/commit/a0c4b1d27d6315256f5ad2db0477c4bab3ac4834) Thanks [@r-hashi01](https://github.com/r-hashi01)! - A project in a folder whose path has a space (or another character URLs escape) keeps its own `src/pages/index` page, without a warning about a missing content config. With a custom `srcDir`, the dev slide editor saves slides again.

- [#334](https://github.com/r-hashi01/astlide/pull/334) [`a1a8a9d`](https://github.com/r-hashi01/astlide/commit/a1a8a9db521d9ab080ee86d87899a3fe65d4b7b8) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Nuxt: the app's own `css` now overrides the built-in themes. Astro: the build warns when a plugin registers a theme, layout or transition name that's already taken.

- [#336](https://github.com/r-hashi01/astlide/pull/336) [`ca69eb4`](https://github.com/r-hashi01/astlide/commit/ca69eb44d4674f3f9fa5f897cfef747483e9c0fc) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Toolbar icons are SVGs drawn in the button's color, the same on every OS, instead of emoji and text symbols. A theme replaces one with `--astlide-icon-<name>` (`--astlide-icon-notes`, …).
- Updated dependencies [[`fea6a5d`](https://github.com/r-hashi01/astlide/commit/fea6a5dbee45b4961376196afaf4379e46c826a1), [`edac338`](https://github.com/r-hashi01/astlide/commit/edac3380cec064a032b3f0f8408a5f5a0138be1a), [`930cbce`](https://github.com/r-hashi01/astlide/commit/930cbcecfa0b3504e5991d7ee0fd2d8f2c598dfc), [`91c5b77`](https://github.com/r-hashi01/astlide/commit/91c5b77060728969cc9107eb64bfb1b0d339fff6), [`a790f15`](https://github.com/r-hashi01/astlide/commit/a790f1540852d8f8a769637ff5cff894fda932d2), [`1ef9218`](https://github.com/r-hashi01/astlide/commit/1ef9218657bdb7656d2d0efdd16b905f5457ca11), [`5320952`](https://github.com/r-hashi01/astlide/commit/5320952815bbd3e6db4117e0020da4bc3c9c76cf), [`5990c26`](https://github.com/r-hashi01/astlide/commit/5990c26990a627d38d653ed18d75528b6b9306ce), [`d8e83c5`](https://github.com/r-hashi01/astlide/commit/d8e83c513188a2d6ff5d0ef19c0deb49e3832138), [`54a11b6`](https://github.com/r-hashi01/astlide/commit/54a11b63dee45115f6ff88f1b103b3cbb24f4245), [`7facbea`](https://github.com/r-hashi01/astlide/commit/7facbeaef81477f6e18ebe77825231c51008e519), [`c363144`](https://github.com/r-hashi01/astlide/commit/c363144e4fd497ea71dff15370e112e25f863a23), [`92723fe`](https://github.com/r-hashi01/astlide/commit/92723fe422773a8d5be104610838f662801a6ef8), [`e4f040b`](https://github.com/r-hashi01/astlide/commit/e4f040b08828fe273eea2e725946bd1f806ca32d), [`59196b6`](https://github.com/r-hashi01/astlide/commit/59196b6e837d5d4b07226370482141a9ba7fd561), [`5141f74`](https://github.com/r-hashi01/astlide/commit/5141f74cc66684cf277f5334aba6a38db56057fa), [`883db38`](https://github.com/r-hashi01/astlide/commit/883db38ba1fd9d5dae136a13fd91d05d629035c8), [`0c5f558`](https://github.com/r-hashi01/astlide/commit/0c5f5585f0b1d74578b1617c791545c524794d57), [`ac07bef`](https://github.com/r-hashi01/astlide/commit/ac07beff592926113a0f4b2d791f6cd46c669219), [`0a8765d`](https://github.com/r-hashi01/astlide/commit/0a8765d173fb8b14aaccb5b30d09ac6a9d313114), [`2541b0e`](https://github.com/r-hashi01/astlide/commit/2541b0edbbff605a612a371f6bf293dc368b92d4), [`9fff903`](https://github.com/r-hashi01/astlide/commit/9fff9030f981b703787fd33ed91ce3895fc2d70e), [`90645a8`](https://github.com/r-hashi01/astlide/commit/90645a845801d98d2566fadaa26d9e7214a0a174), [`012f634`](https://github.com/r-hashi01/astlide/commit/012f63471d957a962e5365aa07637bd7eee061fe), [`afbbfd3`](https://github.com/r-hashi01/astlide/commit/afbbfd3eb4e437fc4f60a21f68e36bab7b85dc7c), [`9571255`](https://github.com/r-hashi01/astlide/commit/9571255ed88caca288396b3c21e4e7c84358ea8c), [`d76b3b7`](https://github.com/r-hashi01/astlide/commit/d76b3b79346070ca434bd3afb5d253f4429fbd80), [`23c2465`](https://github.com/r-hashi01/astlide/commit/23c2465266c47df5eed2a60db84cedbeddfa5a1b), [`b2e32fd`](https://github.com/r-hashi01/astlide/commit/b2e32fd2d1f5cf2e958d1aad08d8d53cbc90ebc8), [`7a26d4d`](https://github.com/r-hashi01/astlide/commit/7a26d4d81ddbbf6552a1de466fd6d0d95d4ab826), [`6d673a7`](https://github.com/r-hashi01/astlide/commit/6d673a796cec6b80e9a19af22a735df4b357f5d7), [`a7b60dc`](https://github.com/r-hashi01/astlide/commit/a7b60dcc72e25d3217cdc34a8fd67b0db2654fde), [`b84e8d7`](https://github.com/r-hashi01/astlide/commit/b84e8d7e5803f1025fe83ba845e5c718ba2de182), [`9975d94`](https://github.com/r-hashi01/astlide/commit/9975d94cee159eeb017d60d3c44d6341749dc4bd), [`81a5518`](https://github.com/r-hashi01/astlide/commit/81a551881795013bc8702a36b3620d74eb1a1ccb), [`adbe580`](https://github.com/r-hashi01/astlide/commit/adbe580ddf9d5dc7ecdf2ea5b1130ecb2c27efd5), [`3433e65`](https://github.com/r-hashi01/astlide/commit/3433e659a38cf387956fd66c47d156ba2ac89461), [`a1a8a9d`](https://github.com/r-hashi01/astlide/commit/a1a8a9db521d9ab080ee86d87899a3fe65d4b7b8), [`ca69eb4`](https://github.com/r-hashi01/astlide/commit/ca69eb44d4674f3f9fa5f897cfef747483e9c0fc), [`5dd9f7a`](https://github.com/r-hashi01/astlide/commit/5dd9f7af14ebfea91507477d85cf55b63ce33b07), [`ba7bb19`](https://github.com/r-hashi01/astlide/commit/ba7bb196299a23c1bccc93243daec510d33a2313)]:
  - @astlide/core@3.1.0

## 3.0.4

### Patch Changes

- [#303](https://github.com/r-hashi01/astlide/pull/303) [`abf5c40`](https://github.com/r-hashi01/astlide/commit/abf5c40073192cf379ff40546dc3f1c2ad0a2054) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Accessibility: on the first and last slide, the unavailable Previous / Next control in the toolbar and the presenter window is now a disabled button (screen readers announce it as disabled) instead of a link with no destination. The camera bubble's "Camera" label is on its video, where screen readers read it.

- [#306](https://github.com/r-hashi01/astlide/pull/306) [`a4200aa`](https://github.com/r-hashi01/astlide/commit/a4200aad83322d29c644e53301ed3954775f64a2) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Accessibility: the slide overview is a list of links (screen readers announced each thumbnail as a list item, not a link). The slide area is a `<main>`, the speaker notes an `<aside>` and the presenter's notes font controls a `<fieldset>`, instead of `<div>`s with those roles. Pages look the same.
- Updated dependencies [[`1bf7b93`](https://github.com/r-hashi01/astlide/commit/1bf7b93086dd31a717c234348fb422f496e1f380), [`abf5c40`](https://github.com/r-hashi01/astlide/commit/abf5c40073192cf379ff40546dc3f1c2ad0a2054), [`0325605`](https://github.com/r-hashi01/astlide/commit/03256053aae2e65eeef9d58c57e3a2ca7e5462a2), [`a4200aa`](https://github.com/r-hashi01/astlide/commit/a4200aad83322d29c644e53301ed3954775f64a2)]:
  - @astlide/core@3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [[`ab6a9cb`](https://github.com/r-hashi01/astlide/commit/ab6a9cbd1773533a42c63b2e3399fea0a8c81565)]:
  - @astlide/core@3.0.3

## 3.0.2

### Patch Changes

- [#297](https://github.com/r-hashi01/astlide/pull/297) [`ab9399e`](https://github.com/r-hashi01/astlide/commit/ab9399e9062956cb6987d4e1c0ba7edfd102e777) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Fix `astro build` and `astlide export` with pnpm and other strict installs, which failed to resolve `@astlide/core/styles/themes/default.css`.

## 3.0.1

### Patch Changes

- [#294](https://github.com/r-hashi01/astlide/pull/294) [`efd2c93`](https://github.com/r-hashi01/astlide/commit/efd2c93d74e1dde22d21efbbaed2d324eda64e59) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Depend on `@astlide/core` 3 (and on `@astlide/react` / `@astlide/vue` 3). The 3.0.0 releases of these packages, and `astlide` 0.2.0, were published depending on the previous versions.
- Updated dependencies [[`efd2c93`](https://github.com/r-hashi01/astlide/commit/efd2c93d74e1dde22d21efbbaed2d324eda64e59)]:
  - @astlide/core@3.0.1

## 3.0.0

### Major Changes

- [#275](https://github.com/r-hashi01/astlide/pull/275) [`3b73a63`](https://github.com/r-hashi01/astlide/commit/3b73a63d1ce05a8452136c0dc570151dfb3b1e59) Thanks [@r-hashi01](https://github.com/r-hashi01)! - **Breaking:** the Astro integration moves out of `@astlide/core` into the new `@astlide/astro`. `@astlide/core` is now the framework-agnostic core: deck reader, rendering and exports, deck runtime, styles, PowerPoint, template stores, the `astlide` CLI and the MCP server. The React, Next.js, Vue and Nuxt packages build on it too.

  To migrate an Astro project:

  1. Install `@astlide/astro` in place of `@astlide/core`. It installs the core and the `astlide` command.
  2. In `astro.config.mjs`, change `import astlide from "@astlide/core"` to `import astlide from "@astlide/astro"`.
  3. In `src/content.config.ts`, import `astlideDeckLoader` and `slideSchema` from `@astlide/astro`, and `@astlide/core/loader` becomes `@astlide/astro/loader`.
  4. Component imports change from `@astlide/core/components/*.astro` to `@astlide/astro/components/*.astro`.

  These stay in `@astlide/core`: `@astlide/core/schema`, `/plugin`, `/context`, `/styles/*`, `/deck`, `/render`, `/runtime`, `/pptx`, `/templates`, `/embed` and `/mcp`. Plugins keep importing `defineAstlidePlugin` from `@astlide/core/plugin`. The `@astlide/core` entry point no longer has the integration or `astlideDeckLoader`. It keeps the schemas, the plugin API and the deck metadata functions.

- [#284](https://github.com/r-hashi01/astlide/pull/284) [`6dd1add`](https://github.com/r-hashi01/astlide/commit/6dd1adda4bc3d5aba7e2710ece77c72c510e216c) Thanks [@r-hashi01](https://github.com/r-hashi01)! - **Breaking:** `@astlide/core` no longer exports `./internal/*` and `./utils/*` as wildcards. Every entry point is now listed in its `exports`.
  - `@astlide/core/internal/diagrams`, `internal/recording` and `internal/pdf-export` become `@astlide/core/runtime/diagrams`, `runtime/media` and `runtime/pdf-export`.
  - `utils/csp`, `utils/favicon`, `utils/pptx-templates` and `utils/slide-mark` move into `@astlide/astro`, the only package that uses them. Its internals are not public API.
  - Still available: `utils/base-path`, `code-highlight`, `mermaid`, `sanitize`, `safe-url` and `slide-title`, plus the helpers the framework packages share (`comment-notes`, `markdown`, `notes`, `export-build`, `pptx-assets`, `slide-scripts`, `network`).
  - Imports with a `.ts` extension (`@astlide/core/utils/network.ts`) no longer resolve. Drop the extension.

- [#291](https://github.com/r-hashi01/astlide/pull/291) [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506) Thanks [@r-hashi01](https://github.com/r-hashi01)! - `@astlide/core` no longer references Vite. Its two Vite plugins, `astlideCommentNotesPlugin` (from `utils/comment-notes`) and `astlideSlideScriptsPlugin` (from `utils/slide-scripts`), move into `@astlide/astro`, the only package that uses them.

### Patch Changes

- Updated dependencies [[`3b73a63`](https://github.com/r-hashi01/astlide/commit/3b73a63d1ce05a8452136c0dc570151dfb3b1e59), [`9360c4a`](https://github.com/r-hashi01/astlide/commit/9360c4a7a0fb686bc0570c6ea84f62ad303ba2af), [`6dd1add`](https://github.com/r-hashi01/astlide/commit/6dd1adda4bc3d5aba7e2710ece77c72c510e216c), [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506), [`98cf488`](https://github.com/r-hashi01/astlide/commit/98cf4884d30042a04f14bf5eba91f5ebd3f3d9ba), [`dcf7d27`](https://github.com/r-hashi01/astlide/commit/dcf7d2735570147aa26182e6d4c1a8bb68309d5d), [`88146fa`](https://github.com/r-hashi01/astlide/commit/88146fa594347d93dd987b0527b18af56da05763), [`c1fb41f`](https://github.com/r-hashi01/astlide/commit/c1fb41f7b97b77af936295b70ad69a3b0a7f5102), [`10167df`](https://github.com/r-hashi01/astlide/commit/10167df9b3adc6b569c3c4aabd282d7cd4b4cb12), [`310ace6`](https://github.com/r-hashi01/astlide/commit/310ace6e12b9520b812bdf3847137ddc680bfdc4), [`20c416d`](https://github.com/r-hashi01/astlide/commit/20c416d9cd0266cb0384aa0d30e4021fe1cfcd34), [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506), [`8f12d72`](https://github.com/r-hashi01/astlide/commit/8f12d72c0476b9a2e7b286a2eff84b7915a7931f), [`43f1d72`](https://github.com/r-hashi01/astlide/commit/43f1d7229a7cf87ad1391d64669d6747fcaf165e), [`6f0433f`](https://github.com/r-hashi01/astlide/commit/6f0433fbd76b7f8a571305425dbab5601e2fad26), [`732b7ab`](https://github.com/r-hashi01/astlide/commit/732b7ab4807c117d50e62d03fa4a8b951c9d442b), [`d041996`](https://github.com/r-hashi01/astlide/commit/d0419962f4af0bb6fc003e07131bce671b77ddc4)]:
  - @astlide/core@3.0.0
