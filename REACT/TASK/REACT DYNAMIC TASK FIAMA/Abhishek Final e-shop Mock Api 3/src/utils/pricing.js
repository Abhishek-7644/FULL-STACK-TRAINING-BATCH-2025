import { SHOP_CONFIG } from "../config/shopConfig";
export const calculatePricing = (subtotal, discountPercent = 0) => {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const safeDiscountPercent = Math.min(
    100,
    Math.max(0, Number(discountPercent) || 0),
  );
  const discount = safeSubtotal * (safeDiscountPercent / 100);
  const taxableAmount = safeSubtotal - discount;
  const vat = taxableAmount * SHOP_CONFIG.VAT_RATE;
  const shipping =
    safeSubtotal === 0 ||
    safeSubtotal >= SHOP_CONFIG.FREE_SHIPPING_THRESHOLD
      ? 0
      : SHOP_CONFIG.SHIPPING_FEE;
  const total = taxableAmount + vat + shipping;
  return {
    subtotal: safeSubtotal,
    discount,
    taxableAmount,
    vat,
    shipping,
    total,
  };
};
export const getVatLabel = () =>
  SHOP_CONFIG.VAT_LABEL + " (" + (SHOP_CONFIG.VAT_RATE * 100) + "%)";