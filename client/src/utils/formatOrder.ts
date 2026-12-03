// "6b033a66b236e45a8838eaa6" -> "#38EAA6" (short, readable order number)
export function formatOrderNumber(id: string): string {
  return `#${id.slice(-6).toUpperCase()}`;
}

// ISO date from the server -> "2 ديسمبر 2026" (Western digits, to match prices)
const dateFormatter = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { dateStyle: "medium" });

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}
