/** Join class names, ignoring falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** True when a string exists and is not just whitespace. */
export function hasText(value?: string | null): value is string {
  return Boolean(value && value.trim().length > 0);
}

/** "Juan Dela Cruz" → "JC" (first and last name initials) */
export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  if (parts.length === 1) return parts[0][0]?.toUpperCase() ?? "";
  return (
    (parts[0][0] ?? "") + (parts[parts.length - 1][0] ?? "")
  ).toUpperCase();
}

/** "2022" + "Present" → "2022 – Present" */
export function formatPeriod(start?: string, end?: string) {
  return [start, end].filter(hasText).join(" – ");
}
