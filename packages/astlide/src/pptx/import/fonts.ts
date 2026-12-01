/**
 * Fonts: theme font references resolved, and CSS font stacks.
 *
 * @module
 */

import type { SlideContext } from "./presentation";

/**
 * East Asian scripts a PowerPoint theme names fonts for
 * (`<a:font script="Jpan" typeface="…"/>`), and the language tags that use
 * each, as BCP 47 prefixes. Later entries win: `zh-TW` is also `zh`.
 */
export const EA_SCRIPT_LANGS = [
	["Jpan", ["ja"]],
	["Hang", ["ko"]],
	["Hans", ["zh"]],
	["Hant", ["zh-Hant", "zh-TW", "zh-HK", "zh-MO"]],
] as const;

/** An East Asian script a theme can name a font for. */
export type EaScript = (typeof EA_SCRIPT_LANGS)[number][0];

/** A theme's font for each East Asian script. */
export type ScriptFonts = Partial<Record<EaScript, string>>;

/**
 * The custom properties a template theme's font stacks take its East Asian
 * font from when the theme names one per script: set on `<html>` for the
 * page's `lang`. The PPTX export names the font they hold.
 */
export const EA_FONT_VARS = { heading: "--astlide-ea-heading", body: "--astlide-ea-body" } as const;

/** Whether `lang` is `prefix` or starts with `prefix-` (CSS `[lang|="…"]`), ignoring case. */
const langMatches = (lang: string, prefix: string) => {
	const l = lang.toLowerCase();
	const p = prefix.toLowerCase();
	return l === p || l.startsWith(`${p}-`);
};

/**
 * The East Asian script whose theme font text in `lang` (a BCP 47 tag) is
 * drawn in: `ja` → `Jpan`, `ko` → `Hang`, `zh-Hant` / `zh-TW` / `zh-HK` /
 * `zh-MO` → `Hant`, other `zh` → `Hans`. Undefined for other languages.
 */
export function scriptForLang(lang: string | undefined): EaScript | undefined {
	let hit: EaScript | undefined;
	if (lang)
		for (const [script, prefixes] of EA_SCRIPT_LANGS)
			if (prefixes.some((p) => langMatches(lang, p))) hit = script;
	return hit;
}

/**
 * A selector for the element `scope` in a language that uses `script`, as
 * {@link scriptForLang} picks it (`zh` but not `zh-TW` for `Hans`).
 */
export function langSelector(script: EaScript, scope = ""): string {
	const at = EA_SCRIPT_LANGS.findIndex(([s]) => s === script);
	const prefixes: readonly string[] = EA_SCRIPT_LANGS[at]?.[1] ?? [];
	const attr = (p: string) => `[lang|="${p}" i]`;
	return prefixes
		.map((p) => {
			// The later scripts' languages under this one (zh-TW under zh) are theirs.
			const theirs = EA_SCRIPT_LANGS.slice(at + 1)
				.flatMap(([, ps]): readonly string[] => ps)
				.filter((q) => langMatches(q, p));
			return `${scope}${attr(p)}${theirs.length ? `:not(${theirs.map(attr).join(",")})` : ""}`;
		})
		.join(",");
}

/**
 * @internal A CSS font stack: the faces in order — the Latin font, then the
 * East Asian one, which draws the characters the first lacks (as PowerPoint
 * uses a run's `a:ea` font for East Asian text).
 */
export function fontStack(...faces: (string | undefined)[]): string {
	// Single quotes: this goes inside style="…". The names are made safe here.
	const names = [...new Set(faces.map((f) => safeFontName(f)).filter(Boolean))];
	return [...names.map((n) => `'${n}'`), "sans-serif"].join(", ");
}

/**
 * @internal A font name from a PowerPoint file, made safe to put anywhere in
 * CSS or HTML (a quoted CSS string, a style attribute, a <style> element):
 * letters, digits, marks, spaces and `-_.+` only — every real font name
 * ("Calibri Light", "游ゴシック", "Noto Sans JP") — at most 64 characters.
 * Undefined when nothing is left.
 */
export function safeFontName(name: string | undefined): string | undefined {
	const clean = (name ?? "")
		.replace(/[^\p{L}\p{N}\p{M} \-_.+]/gu, "")
		.replace(/ {2,}/g, " ")
		.trim()
		.slice(0, 64)
		.trim();
	return clean || undefined;
}

/** @internal */
export function resolveFont(
	face: string | undefined,
	fonts: SlideContext["fonts"],
): string | undefined {
	if (!face) return undefined;
	// +mj-lt / +mn-lt: the theme's Latin fonts; +mj-ea / +mn-ea: its East Asian ones.
	if (face.startsWith("+mj"))
		return face === "+mj-ea" ? (fonts.majorEa ?? fonts.major) : fonts.major;
	if (face.startsWith("+mn"))
		return face === "+mn-ea" ? (fonts.minorEa ?? fonts.minor) : fonts.minor;
	return face;
}
