// Every `Intl.DateTimeFormat` that formats a date holds native memory outside
// the JavaScript heap, which the garbage collector frees too late: building one
// per call fills the container. Keep one per locale and options instead.
/** @type {Map<string, Intl.DateTimeFormat>} */
const formatters = new Map();

/**
 * The formatter of a locale and options, built once and reused.
 * @param {string} locale BCP 47 language tag
 * @param {Intl.DateTimeFormatOptions} [options]
 * @returns {Intl.DateTimeFormat}
 * @throws {RangeError} unknown time zone or invalid locale (nothing is kept)
 */
export function dateFormatter(locale, options = {}) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, options);
    formatters.set(key, formatter);
  }
  return formatter;
}
