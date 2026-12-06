import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "./config";
import { MESSAGE_FILES } from "./namespaces";

type Messages = Record<string, unknown>;

function isPlainObject(value: unknown): value is Messages {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Deep merge: values from `override` win, anything missing falls back to `base`. */
function deepMerge(base: Messages, override: Messages): Messages {
  const result: Messages = { ...base };
  for (const key of Object.keys(override)) {
    const a = base[key];
    const b = override[key];
    result[key] = isPlainObject(a) && isPlainObject(b) ? deepMerge(a, b) : b;
  }
  return result;
}

async function loadFile(locale: Locale, file: string): Promise<Messages> {
  try {
    return (await import(`../messages/${locale}/${file}.json`)).default as Messages;
  } catch {
    // Missing files are expected until later parts are added.
    return {};
  }
}

async function loadLocale(locale: Locale): Promise<Messages> {
  const parts = await Promise.all(MESSAGE_FILES.map((file) => loadFile(locale, file)));
  return parts.reduce<Messages>((acc, part) => deepMerge(acc, part), {});
}

export default getRequestConfig(async () => {
  const store = await cookies();
  const cookieValue = store.get(LOCALE_COOKIE)?.value;
  const locale: Locale = isLocale(cookieValue) ? cookieValue : defaultLocale;

  const english = await loadLocale("en");
  const messages = locale === "en" ? english : deepMerge(english, await loadLocale(locale));

  return { locale, messages };
});