# @astlide/nuxt

## 3.2.0

### Minor Changes

- [#503](https://github.com/r-hashi01/astlide/pull/503) [`34eee61`](https://github.com/r-hashi01/astlide/commit/34eee61157acde3cb4ba72c6639c43ae62ec94ba) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Add `lang` to a deck's `_config.json` (such as `"ja"`, `"ko"`, `"zh-CN"` or `"zh-TW"`). The deck's pages use it as `<html lang>` (`"en"` when it's not set). With a PowerPoint template as the theme, Japanese, Chinese and Korean text now uses the template's font for that language, in the browser and in the exported PPTX, when the template names fonts per language (as PowerPoint's own templates do).

### Patch Changes

- Updated dependencies [[`34eee61`](https://github.com/r-hashi01/astlide/commit/34eee61157acde3cb4ba72c6639c43ae62ec94ba), [`8400ddf`](https://github.com/r-hashi01/astlide/commit/8400ddf4951f16a0da176f88e1b326a8d5fd6757)]:
  - @astlide/core@3.2.0
  - @astlide/vue@3.2.0

## 3.1.1

### Patch Changes

- Updated dependencies [[`748a0b0`](https://github.com/r-hashi01/astlide/commit/748a0b008a8b1404ef60533bc566b254ab50f69e), [`a44ddb8`](https://github.com/r-hashi01/astlide/commit/a44ddb8df60e85be613c318d907554938f486fbb), [`786ee54`](https://github.com/r-hashi01/astlide/commit/786ee54e2709e6a305b3e810e6a38ea012d84c73), [`8f0d79d`](https://github.com/r-hashi01/astlide/commit/8f0d79d29a932e3a0a5380ef5b652246823767df), [`346054c`](https://github.com/r-hashi01/astlide/commit/346054ccff9accccbc1150d1b7dfa00908e4dcc6), [`e605bf6`](https://github.com/r-hashi01/astlide/commit/e605bf62c428733cedce903f4eb92339192544cd), [`e332e68`](https://github.com/r-hashi01/astlide/commit/e332e688a0b8bed85f78d874d77e9eb9edb64f9f), [`1c52e9e`](https://github.com/r-hashi01/astlide/commit/1c52e9e7520a8796251220f4099b7714e1a23159), [`c3fde1c`](https://github.com/r-hashi01/astlide/commit/c3fde1cd4616137430a327083ec03e6386f9e9d7), [`8a3883b`](https://github.com/r-hashi01/astlide/commit/8a3883bc9a839db9c2c2f59f187227447c30e47c), [`f60f70f`](https://github.com/r-hashi01/astlide/commit/f60f70f8d63a5a41fc124bc84763782d2ff2e94f), [`ee0510b`](https://github.com/r-hashi01/astlide/commit/ee0510bc564b28674db46b258b76614bcca97263), [`c3908f2`](https://github.com/r-hashi01/astlide/commit/c3908f28467762d5163071426379a71d830bc4b7), [`049ec05`](https://github.com/r-hashi01/astlide/commit/049ec05c8ec3c3ecf1da9128264c16aa363c6f83), [`6dd0f31`](https://github.com/r-hashi01/astlide/commit/6dd0f31fb6905918c054a0db4f9bc924bf806035), [`da197f7`](https://github.com/r-hashi01/astlide/commit/da197f733f5f851d397a450493e52a636ad7362b), [`e35df10`](https://github.com/r-hashi01/astlide/commit/e35df107dcddb6c72115890a242b68405e5f3204), [`037f939`](https://github.com/r-hashi01/astlide/commit/037f939a6250eec66bf53701f056259fca84cc05), [`749db0d`](https://github.com/r-hashi01/astlide/commit/749db0d6ece13ddac1b40aeac8693dda2d8fd04b), [`73bb40b`](https://github.com/r-hashi01/astlide/commit/73bb40bdd737acf1f27198d1bb4d2af9325b6df1), [`c65bd0d`](https://github.com/r-hashi01/astlide/commit/c65bd0d9ca5a175f918e734d35c3f22738a22e85), [`f0e6d7b`](https://github.com/r-hashi01/astlide/commit/f0e6d7b4e1bab82c6f8a4ce1f831a8498c46c4bc), [`19c8911`](https://github.com/r-hashi01/astlide/commit/19c8911cc88f0cafe55c6c517c16ad747b4e1398), [`32e082a`](https://github.com/r-hashi01/astlide/commit/32e082ab406e9fab76af3c4e3da497997e1d6557), [`62a2ff0`](https://github.com/r-hashi01/astlide/commit/62a2ff057f093611d5dbdf4c4f61c5b682de8a95)]:
  - @astlide/core@3.1.1
  - @astlide/vue@3.1.1

## 3.1.0

### Minor Changes

- [#405](https://github.com/r-hashi01/astlide/pull/405) [`9571255`](https://github.com/r-hashi01/astlide/commit/9571255ed88caca288396b3c21e4e7c84358ea8c) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Share pictures for decks: `ogImage` in `_config.json` (an absolute URL, or a path from the site root) becomes the slide pages' `og:image` and `twitter:image`, with a large Twitter / X card. Pages of decks without one get a summary card.

### Patch Changes

- [#325](https://github.com/r-hashi01/astlide/pull/325) [`a790f15`](https://github.com/r-hashi01/astlide/commit/a790f1540852d8f8a769637ff5cff894fda932d2) Thanks [@r-hashi01](https://github.com/r-hashi01)! - `@astlide/core/runtime/page` exports `slideUrl()`, `slideNeighbours()` and `noNotesText()`: a slide page's URL, its previous / next / first / last slides and the "no notes" text, computed one way for Astro, React, Vue, Next, Nuxt and the runtime. Astro slide pages now encode the deck name in their toolbar and presenter links, as the runtime already did.

- [#381](https://github.com/r-hashi01/astlide/pull/381) [`ac07bef`](https://github.com/r-hashi01/astlide/commit/ac07beff592926113a0f4b2d791f6cd46c669219) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Next.js and Nuxt: the toolbar's PDF download works, and with a base path or trailing slashes it captures the right print view. In Next.js, a deck whose name has a `%` no longer breaks the build. Nuxt has a `trailingSlash` option.

- [#319](https://github.com/r-hashi01/astlide/pull/319) [`012f634`](https://github.com/r-hashi01/astlide/commit/012f63471d957a962e5365aa07637bd7eee061fe) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Speaker notes stay out of production pages by default, as in the Astro integration: `createDeckRoutes()` and the Nuxt module take `notes: "dev" | "public"` (default `"dev"`). With `"dev"`, production pages, the print view and Nuxt's bundles carry no notes, from frontmatter, trailing comments or `<SpeakerNotes>`. Set `notes: "public"` to keep them, for example to export a PPTX with notes from a production server.

  `compileSlideMdx()` and `evaluateSlideMdx()` take `notes: false` to leave `<SpeakerNotes>` / `<Notes>` blocks out of the compiled code.

- [#376](https://github.com/r-hashi01/astlide/pull/376) [`b84e8d7`](https://github.com/r-hashi01/astlide/commit/b84e8d7e5803f1025fe83ba845e5c718ba2de182) Thanks [@r-hashi01](https://github.com/r-hashi01)! - With Nuxt or Next, a key pressed while the next slide is still loading no longer moves from the slide being left (one ArrowLeft right after ArrowRight could go back two slides). Navigation keys pressed in that moment are ignored, as on a page load.

- [#334](https://github.com/r-hashi01/astlide/pull/334) [`a1a8a9d`](https://github.com/r-hashi01/astlide/commit/a1a8a9db521d9ab080ee86d87899a3fe65d4b7b8) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Nuxt: the app's own `css` now overrides the built-in themes. Astro: the build warns when a plugin registers a theme, layout or transition name that's already taken.
- Updated dependencies [[`fea6a5d`](https://github.com/r-hashi01/astlide/commit/fea6a5dbee45b4961376196afaf4379e46c826a1), [`edac338`](https://github.com/r-hashi01/astlide/commit/edac3380cec064a032b3f0f8408a5f5a0138be1a), [`930cbce`](https://github.com/r-hashi01/astlide/commit/930cbcecfa0b3504e5991d7ee0fd2d8f2c598dfc), [`91c5b77`](https://github.com/r-hashi01/astlide/commit/91c5b77060728969cc9107eb64bfb1b0d339fff6), [`a790f15`](https://github.com/r-hashi01/astlide/commit/a790f1540852d8f8a769637ff5cff894fda932d2), [`1ef9218`](https://github.com/r-hashi01/astlide/commit/1ef9218657bdb7656d2d0efdd16b905f5457ca11), [`5320952`](https://github.com/r-hashi01/astlide/commit/5320952815bbd3e6db4117e0020da4bc3c9c76cf), [`5990c26`](https://github.com/r-hashi01/astlide/commit/5990c26990a627d38d653ed18d75528b6b9306ce), [`d8e83c5`](https://github.com/r-hashi01/astlide/commit/d8e83c513188a2d6ff5d0ef19c0deb49e3832138), [`54a11b6`](https://github.com/r-hashi01/astlide/commit/54a11b63dee45115f6ff88f1b103b3cbb24f4245), [`7facbea`](https://github.com/r-hashi01/astlide/commit/7facbeaef81477f6e18ebe77825231c51008e519), [`c363144`](https://github.com/r-hashi01/astlide/commit/c363144e4fd497ea71dff15370e112e25f863a23), [`92723fe`](https://github.com/r-hashi01/astlide/commit/92723fe422773a8d5be104610838f662801a6ef8), [`e4f040b`](https://github.com/r-hashi01/astlide/commit/e4f040b08828fe273eea2e725946bd1f806ca32d), [`59196b6`](https://github.com/r-hashi01/astlide/commit/59196b6e837d5d4b07226370482141a9ba7fd561), [`5141f74`](https://github.com/r-hashi01/astlide/commit/5141f74cc66684cf277f5334aba6a38db56057fa), [`883db38`](https://github.com/r-hashi01/astlide/commit/883db38ba1fd9d5dae136a13fd91d05d629035c8), [`0c5f558`](https://github.com/r-hashi01/astlide/commit/0c5f5585f0b1d74578b1617c791545c524794d57), [`ac07bef`](https://github.com/r-hashi01/astlide/commit/ac07beff592926113a0f4b2d791f6cd46c669219), [`0a8765d`](https://github.com/r-hashi01/astlide/commit/0a8765d173fb8b14aaccb5b30d09ac6a9d313114), [`2541b0e`](https://github.com/r-hashi01/astlide/commit/2541b0edbbff605a612a371f6bf293dc368b92d4), [`9fff903`](https://github.com/r-hashi01/astlide/commit/9fff9030f981b703787fd33ed91ce3895fc2d70e), [`90645a8`](https://github.com/r-hashi01/astlide/commit/90645a845801d98d2566fadaa26d9e7214a0a174), [`012f634`](https://github.com/r-hashi01/astlide/commit/012f63471d957a962e5365aa07637bd7eee061fe), [`afbbfd3`](https://github.com/r-hashi01/astlide/commit/afbbfd3eb4e437fc4f60a21f68e36bab7b85dc7c), [`9571255`](https://github.com/r-hashi01/astlide/commit/9571255ed88caca288396b3c21e4e7c84358ea8c), [`d76b3b7`](https://github.com/r-hashi01/astlide/commit/d76b3b79346070ca434bd3afb5d253f4429fbd80), [`23c2465`](https://github.com/r-hashi01/astlide/commit/23c2465266c47df5eed2a60db84cedbeddfa5a1b), [`b2e32fd`](https://github.com/r-hashi01/astlide/commit/b2e32fd2d1f5cf2e958d1aad08d8d53cbc90ebc8), [`7a26d4d`](https://github.com/r-hashi01/astlide/commit/7a26d4d81ddbbf6552a1de466fd6d0d95d4ab826), [`6d673a7`](https://github.com/r-hashi01/astlide/commit/6d673a796cec6b80e9a19af22a735df4b357f5d7), [`a7b60dc`](https://github.com/r-hashi01/astlide/commit/a7b60dcc72e25d3217cdc34a8fd67b0db2654fde), [`b84e8d7`](https://github.com/r-hashi01/astlide/commit/b84e8d7e5803f1025fe83ba845e5c718ba2de182), [`9975d94`](https://github.com/r-hashi01/astlide/commit/9975d94cee159eeb017d60d3c44d6341749dc4bd), [`81a5518`](https://github.com/r-hashi01/astlide/commit/81a551881795013bc8702a36b3620d74eb1a1ccb), [`adbe580`](https://github.com/r-hashi01/astlide/commit/adbe580ddf9d5dc7ecdf2ea5b1130ecb2c27efd5), [`3433e65`](https://github.com/r-hashi01/astlide/commit/3433e659a38cf387956fd66c47d156ba2ac89461), [`a1a8a9d`](https://github.com/r-hashi01/astlide/commit/a1a8a9db521d9ab080ee86d87899a3fe65d4b7b8), [`ca69eb4`](https://github.com/r-hashi01/astlide/commit/ca69eb44d4674f3f9fa5f897cfef747483e9c0fc), [`5dd9f7a`](https://github.com/r-hashi01/astlide/commit/5dd9f7af14ebfea91507477d85cf55b63ce33b07), [`ba7bb19`](https://github.com/r-hashi01/astlide/commit/ba7bb196299a23c1bccc93243daec510d33a2313)]:
  - @astlide/core@3.1.0
  - @astlide/vue@3.1.0

## 3.0.4

### Patch Changes

- Updated dependencies [[`1bf7b93`](https://github.com/r-hashi01/astlide/commit/1bf7b93086dd31a717c234348fb422f496e1f380), [`abf5c40`](https://github.com/r-hashi01/astlide/commit/abf5c40073192cf379ff40546dc3f1c2ad0a2054), [`0325605`](https://github.com/r-hashi01/astlide/commit/03256053aae2e65eeef9d58c57e3a2ca7e5462a2), [`a4200aa`](https://github.com/r-hashi01/astlide/commit/a4200aad83322d29c644e53301ed3954775f64a2)]:
  - @astlide/core@3.0.4
  - @astlide/vue@3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [[`ab6a9cb`](https://github.com/r-hashi01/astlide/commit/ab6a9cbd1773533a42c63b2e3399fea0a8c81565)]:
  - @astlide/core@3.0.3
  - @astlide/vue@3.0.3

## 3.0.1

### Patch Changes

- [#294](https://github.com/r-hashi01/astlide/pull/294) [`efd2c93`](https://github.com/r-hashi01/astlide/commit/efd2c93d74e1dde22d21efbbaed2d324eda64e59) Thanks [@r-hashi01](https://github.com/r-hashi01)! - Depend on `@astlide/core` 3 (and on `@astlide/react` / `@astlide/vue` 3). The 3.0.0 releases of these packages, and `astlide` 0.2.0, were published depending on the previous versions.
- Updated dependencies [[`efd2c93`](https://github.com/r-hashi01/astlide/commit/efd2c93d74e1dde22d21efbbaed2d324eda64e59)]:
  - @astlide/core@3.0.1
  - @astlide/vue@3.0.1

## 3.0.0

### Major Changes

- [#291](https://github.com/r-hashi01/astlide/pull/291) [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506) Thanks [@r-hashi01](https://github.com/r-hashi01)! - First release, versioned with Astlide 3:
  - **`@astlide/react`:** Astlide's slides, components and deck page as React components.
  - **`@astlide/next`:** a folder of decks as pages of a Next.js app.
  - **`@astlide/vue`:** the same as `@astlide/react`, for Vue.
  - **`@astlide/nuxt`:** a Nuxt module serving a folder of decks.

  The decks are the same files as in an Astro site, MDX included.

### Patch Changes

- Updated dependencies [[`3b73a63`](https://github.com/r-hashi01/astlide/commit/3b73a63d1ce05a8452136c0dc570151dfb3b1e59), [`9360c4a`](https://github.com/r-hashi01/astlide/commit/9360c4a7a0fb686bc0570c6ea84f62ad303ba2af), [`6dd1add`](https://github.com/r-hashi01/astlide/commit/6dd1adda4bc3d5aba7e2710ece77c72c510e216c), [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506), [`98cf488`](https://github.com/r-hashi01/astlide/commit/98cf4884d30042a04f14bf5eba91f5ebd3f3d9ba), [`dcf7d27`](https://github.com/r-hashi01/astlide/commit/dcf7d2735570147aa26182e6d4c1a8bb68309d5d), [`88146fa`](https://github.com/r-hashi01/astlide/commit/88146fa594347d93dd987b0527b18af56da05763), [`c1fb41f`](https://github.com/r-hashi01/astlide/commit/c1fb41f7b97b77af936295b70ad69a3b0a7f5102), [`10167df`](https://github.com/r-hashi01/astlide/commit/10167df9b3adc6b569c3c4aabd282d7cd4b4cb12), [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506), [`310ace6`](https://github.com/r-hashi01/astlide/commit/310ace6e12b9520b812bdf3847137ddc680bfdc4), [`20c416d`](https://github.com/r-hashi01/astlide/commit/20c416d9cd0266cb0384aa0d30e4021fe1cfcd34), [`934761a`](https://github.com/r-hashi01/astlide/commit/934761af53671800510c22a62bfff7bf38c7e506), [`8f12d72`](https://github.com/r-hashi01/astlide/commit/8f12d72c0476b9a2e7b286a2eff84b7915a7931f), [`43f1d72`](https://github.com/r-hashi01/astlide/commit/43f1d7229a7cf87ad1391d64669d6747fcaf165e), [`6f0433f`](https://github.com/r-hashi01/astlide/commit/6f0433fbd76b7f8a571305425dbab5601e2fad26), [`732b7ab`](https://github.com/r-hashi01/astlide/commit/732b7ab4807c117d50e62d03fa4a8b951c9d442b), [`d041996`](https://github.com/r-hashi01/astlide/commit/d0419962f4af0bb6fc003e07131bce671b77ddc4)]:
  - @astlide/core@3.0.0
  - @astlide/vue@3.0.0
