---
title: PowerPoint テンプレート
description: PowerPoint や Google スライドのテンプレートをテーマとして登録し、スライドを Markdown で書く方法を説明します。
---

会社の PowerPoint テンプレートがあれば、それをテーマとして登録できます。スライドは Markdown で書いたまま、テンプレートのデザインで表示されます。テンプレートの背景や装飾、テーマの色とフォント、スライド番号が反映され、本文はテンプレートのプレースホルダーの位置に、その文字スタイルで入ります。

まず、`astro.config.mjs` でテンプレートのファイルにテーマ名を付けて登録します。

```js
// astro.config.mjs
import astlide from "@astlide/astro";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [
    astlide({
      templates: { brand: "./templates/brand.pptx" },
    }),
  ],
});
```

次に、デッキの `_config.json` でそのテーマ名を指定します。

```json
// src/content/decks/q3-review/_config.json
{ "title": "Q3 review", "theme": "brand" }
```

![PowerPoint テンプレートの「タイトル スライド」レイアウトで表示した表紙。テンプレートの紺の背景と右上の四角、セリフ体の見出し、オレンジの線が出ている](../../../../assets/gallery/from-template-1.png)

登録できるファイルは、プレゼンテーション（`.pptx`）、テンプレート（`.potx`）、Office テーマ（`.thmx`）です。Google スライドのテンプレートを使う場合は、「ファイル → ダウンロード → Microsoft PowerPoint」でダウンロードしたファイルを登録してください。`astro dev` の実行中にテンプレートのファイルを保存し直すと、デッキが再読み込みされます。

チームのテンプレートを[テンプレートの保存先](/ja/guides/template-storage/)（共有のフォルダーやバケット）で管理しているなら、ファイルの代わりに保存先を指定できます。保存先にあるテンプレートが、すべてテーマとして使えるようになります。

```js
astlide({ templates: "s3://acme-assets/astlide/templates" })
```

## 内容が入る場所

スライドが見出しで始まっていれば、その見出しはレイアウトのタイトル用プレースホルダーに入ります。残りの内容は本文用プレースホルダーに入ります。フォント、サイズ、色、配置、内側の余白は、プレースホルダーの設定がそのまま使われます。

```md
---
slideLayout: default
---

# What we shipped        ← the title placeholder

- Import PowerPoint      ← the body placeholder
- Templates as themes
```

本文用プレースホルダーが 2 つ横に並んだレイアウトでは、`<Left>` の中身が 1 つ目に、`<Right>` の中身が 2 つ目に入ります。2 つの間隔はテンプレートと同じです。スライド番号のプレースホルダーがあるレイアウトでは、そこにスライドの番号が表示されます。

![2 列のスライド。見出しはテンプレートのタイトル用プレースホルダー、2 つのリストは 2 つの本文用プレースホルダーに入り、右下にスライド番号が出ている](../../../../assets/gallery/from-template-4.png)

## レイアウトの対応

組み込みのレイアウトは、テンプレートの中の対応するレイアウトで表示されます。

| `slideLayout` | テンプレートのレイアウト |
|---|---|
| `cover` | タイトル スライド |
| `section` | セクション見出し |
| `default` | タイトルとコンテンツ |
| `two-column` | 2 つのコンテンツ |
| `code` | タイトルのみ（なければタイトルとコンテンツ） |

対応するレイアウトは、PowerPoint で設定されているレイアウトの種類で探します。Google スライドから書き出したファイルでは種類が設定されていないことが多いため、"Title slide" や "Section header" のような名前でも探します。`default` に合うレイアウトが見つからない場合は、タイトルと本文用プレースホルダーを 1 つずつ持つ最初のレイアウトを使います。

テンプレートのレイアウトは、どれでも直接指定できます。レイアウト名をスラッグにした値を `slideLayout` に書いてください。たとえば `slideLayout: comparison`、`slideLayout: title-only`、`slideLayout: picture-with-caption` のように指定します。

表にないほかの組み込みレイアウト（`quote`、`statement`、`image-left` など）は、本来の配置のまま、テンプレートのマスターの背景の上に表示されます。スライドで `background` を指定した場合は、テンプレートの装飾の代わりにその背景が表示されます。

## テーマ変数

テーマ変数にはテンプレートの値が入ります。コンポーネントや独自の CSS も、テンプレートの色とフォントで表示されます。

| 変数 | テンプレート側の値 |
|---|---|
| `--color-background` / `--color-foreground` | 背景 1 / テキスト 1 |
| `--color-primary` / `--color-accent` | アクセント 1 / アクセント 2 |
| `--color-secondary` / `--color-muted` | テキスト 2 / 背景 2 |
| `--font-heading` / `--font-body` | 見出し / 本文のフォント |
| `--font-size-base` / `--font-size-h1` | 「タイトルとコンテンツ」の本文 / タイトルの文字サイズ |

ほかのテーマと同じく、テンプレートのフォントはスライドを表示する環境で使える必要があります。その環境にインストールするか、PowerPoint の「ファイルにフォントを埋め込む」でテンプレートに埋め込んでください。

## 日本語・中国語・韓国語のフォント

PowerPoint 標準のテンプレートをはじめ、多くのテンプレートは言語ごとに別のフォントを指定しています（日本語なら游ゴシックなど）。デッキの [`lang`](/ja/reference/configuration/#デッキの-_configjson) を設定すると、日本語・中国語・韓国語の文字にテンプレートがその言語用に指定したフォントを使います。ブラウザでの表示と、書き出した PPTX の両方に効きます。

```json
// src/content/decks/q3-review/_config.json
{ "title": "Q3 review", "theme": "brand", "lang": "ja" }
```

日本語は `"ja"`、韓国語は `"ko"`、簡体字中国語は `"zh-CN"`、繁体字中国語は `"zh-TW"` か `"zh-HK"` です。`lang` がないと、これらの文字はシステムの標準フォントで表示されます。テンプレートが全言語共通の東アジア言語用フォントを 1 つ指定している場合は、`lang` に関係なくそのフォントを使います。

## コードから使う

`@astlide/core/pptx` を使うと、インテグレーションを通さずにテンプレートを読み込めます。

```ts
import { pptxToTemplate, templateCss } from "@astlide/core/pptx";

const template = pptxToTemplate(await readFile("brand.pptx"), {
  media: ({ name, data, type }) => saveSomewhere(name, data, type),
});
template.layouts;   // per layout: name, id, artwork HTML, title / body / slide-number boxes
template.aliases;   // built-in layout → template layout
templateCss(template, "brand"); // the theme's CSS
```

## 制限

- スライドの縦横比は 16:9 です。4:3 のテンプレートは中央に配置され、左右はテンプレートの背景色で埋まります。
- 画像、グラフ、表のプレースホルダーには何も入りません。日付とフッターのプレースホルダーも空のままです。
- PPTX に書き出すと、テンプレートの装飾は各スライド上の図形として描かれます。PowerPoint のスライドマスターにはなりません。
