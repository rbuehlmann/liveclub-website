// JSON.stringify leaves "<" as is, so a club name containing "</script>" would
// end the tag and run as HTML.
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
