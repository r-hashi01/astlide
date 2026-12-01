"use client";

/**
 * The client side of Astlide's Next.js pages: `<DeckPage>` driven by Next's
 * router, and the print view's setup. Rendered by `createDeckRoutes`.
 *
 * @module
 */

import { applyPageFlags } from "@astlide/core/runtime";
import { DeckPage, type DeckPageProps } from "@astlide/react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

/** `mermaid`, when the app renders `<AstlideMermaid />` (see `@astlide/next/mermaid`). */
const loadMermaid = () =>
	typeof window !== "undefined" && window.__astlide_load_mermaid
		? (window.__astlide_load_mermaid() as never)
		: (Promise.reject(new Error("no mermaid")) as never);
const hasMermaid = () => typeof window !== "undefined" && !!window.__astlide_load_mermaid;
/** The toolbar's PDF download (`@astlide/crispdf`, loaded when it's clicked). */
const loadPdfExport = () => import("@astlide/core/runtime/pdf-export");

/** A slide page: `<DeckPage>` with Next's router, the presenter window from the URL. */
export function NextDeckPage({
	theme,
	lang,
	...props
}: Omit<DeckPageProps, "navigate" | "presenter"> & { theme: string; lang: string }) {
	const router = useRouter();
	const navigate = useCallback(
		(url: string, { replace }: { replace: boolean }) =>
			replace ? router.replace(url) : router.push(url),
		[router],
	);
	// The presenter window is `?presenter` (or the popup): known on the client only.
	const [presenter, setPresenter] = useState(false);
	useEffect(() => {
		setPresenter(
			new URLSearchParams(location.search).has("presenter") || window.name === "astlide-presenter",
		);
	}, []);
	// The deck's theme and language on <html> (the page's script set them on the first
	// load; this keeps them right after client-side navigation to another deck).
	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		document.documentElement.lang = lang;
	}, [theme, lang]);
	return (
		<DeckPage
			{...props}
			navigate={navigate}
			presenter={presenter}
			loadMermaid={hasMermaid() ? loadMermaid : null}
			loadPdfExport={loadPdfExport}
		/>
	);
}

/**
 * The print view's setup: its `<html>` attributes (again after client-side
 * navigation, where the page's script doesn't run), page flags and diagrams
 * (exporters wait for `data-diagrams-ready`).
 */
export function PrintViewSetup({ attributes }: { attributes: Record<string, string> }) {
	useEffect(() => {
		for (const [k, v] of Object.entries(attributes)) document.documentElement.setAttribute(k, v);
		applyPageFlags();
		void import("@astlide/core/runtime/diagrams").then((m) =>
			m.renderDiagramsWith(hasMermaid() ? loadMermaid : null),
		);
	}, [attributes]);
	return null;
}
