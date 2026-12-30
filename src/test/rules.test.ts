import { describe, expect, it } from "vitest";

import {
  cartTotals,
  clampQty,
  discountPercent,
  isValidMobile,
  makeOrderNumber,
  telHref,
  whatsappHref,
} from "@/lib/rules";

describe("shop rules", () => {
  it("accepts Indian mobile numbers and rejects others", () => {
    expect(isValidMobile("88888 88243")).toBe(true);
    expect(isValidMobile("+91 8888888243")).toBe(true);
    expect(isValidMobile("12345")).toBe(false);
    expect(isValidMobile("1234567890")).toBe(false);
  });

  it("adds price times quantity for the cart total", () => {
    expect(cartTotals([{ price: 1250, qty: 2.5 }, { price: 649, qty: 1 }]).total).toBe(3774);
  });

  it("shows a discount only when the regular price is higher", () => {
    expect(discountPercent(1250, 1450)).toBe(14);
    expect(discountPercent(980, 980)).toBe(0);
  });

  it("keeps quantities within stock and on the unit step", () => {
    expect(clampQty(0, 40, 0.5)).toBe(0.5);
    expect(clampQty(999, 40, 1)).toBe(40);
    expect(clampQty(2.3, 40, 0.5)).toBe(2.5);
  });

  it("builds the business call and WhatsApp links", () => {
    expect(telHref("88888 88243")).toBe("tel:+918888888243");
    expect(whatsappHref("88888 88243")).toBe("https://wa.me/918888888243");
  });

  it("generates a demo order number", () => {
    expect(makeOrderNumber(new Date(2026, 11, 30), 0.5)).toBe("JPS-261230-5500");
  });
});
