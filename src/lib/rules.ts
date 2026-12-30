// Pure business rules shared by the shop and the admin panel.

export function formatINR(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

/** Indian mobile: 10 digits starting 6-9, optionally prefixed with +91, 91 or 0. */
export function normaliseMobile(input: string): string | null {
  const digits = input.replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function isValidMobile(input: string): boolean {
  return normaliseMobile(input) !== null;
}

export function isValidEmail(input: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.trim());
}

export function isValidPincode(input: string): boolean {
  return /^[1-9]\d{5}$/.test(input.trim());
}

/** Whole-number percentage saved, 0 when there is no discount. */
export function discountPercent(price: number, mrp: number): number {
  if (!(mrp > price) || mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function cartTotals(lines: { price: number; qty: number }[]): { subtotal: number; total: number } {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  return { subtotal, total: subtotal };
}

/** Keeps a quantity inside 1 step..stock, snapped to the step (0.5 m for fabric, 1 for pieces). */
export function clampQty(qty: number, stock: number, step: number): number {
  const snapped = Math.round(qty / step) * step;
  const max = Math.max(step, Math.floor(stock / step) * step);
  return Math.min(max, Math.max(step, snapped));
}

function phoneDigits(phone: string): string {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
}

export function telHref(phone: string): string {
  return "tel:+" + phoneDigits(phone);
}

export function whatsappHref(phone: string): string {
  return "https://wa.me/" + phoneDigits(phone);
}

export function displayPhone(phone: string): string {
  const d = phoneDigits(phone);
  if (d.length === 12 && d.startsWith("91")) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return phone;
}

export function makeOrderNumber(now: Date, random: number): string {
  const p = (n: number) => String(n).padStart(2, "0");
  const stamp = `${String(now.getFullYear()).slice(2)}${p(now.getMonth() + 1)}${p(now.getDate())}`;
  return `JPS-${stamp}-${String(Math.floor(random * 9000) + 1000)}`;
}
