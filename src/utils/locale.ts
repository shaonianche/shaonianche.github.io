import { getI18nConfig } from "emdash";

/**
 * The default locale from the site's Astro `i18n` config, if it names a
 * language this runtime can format. 本站中文内容，回退到 zh-CN 而非模板的 en-US。
 */
const SITE_LOCALE = "zh-CN";

export function getSiteLocale(): string {
	const locale = getI18nConfig()?.defaultLocale;
	if (!locale) return SITE_LOCALE;
	try {
		return Intl.DateTimeFormat.supportedLocalesOf(locale)[0] ?? SITE_LOCALE;
	} catch {
		// Malformed tags such as "pt_BR" throw instead of matching nothing.
		return SITE_LOCALE;
	}
}

const DATE_FORMATS_KEY = Symbol.for("emdash:template-blog:date-formats");
const g = globalThis as Record<symbol, unknown>;
// eslint-disable-next-line typescript/no-unsafe-type-assertion -- globalThis singleton pattern
const dateFormats = (g[DATE_FORMATS_KEY] ??= new Map()) as Map<string, Intl.DateTimeFormat>;

/** Formats a date in the site's locale. */
export function formatDate(date: Date, month: "long" | "short"): string {
	if (Number.isNaN(date.getTime())) return "Invalid Date";
	const locale = getSiteLocale();
	const key = `${locale}:${month}`;
	let format = dateFormats.get(key);
	if (!format) {
		format = new Intl.DateTimeFormat(locale, { year: "numeric", month, day: "numeric" });
		dateFormats.set(key, format);
	}
	return format.format(date);
}
