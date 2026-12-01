---
"@astlide/core": minor
"@astlide/astro": minor
"@astlide/next": minor
"@astlide/nuxt": minor
---

Add `lang` to a deck's `_config.json` (such as `"ja"`, `"ko"`, `"zh-CN"` or `"zh-TW"`). The deck's pages use it as `<html lang>` (`"en"` when it's not set). With a PowerPoint template as the theme, Japanese, Chinese and Korean text now uses the template's font for that language, in the browser and in the exported PPTX, when the template names fonts per language (as PowerPoint's own templates do).
