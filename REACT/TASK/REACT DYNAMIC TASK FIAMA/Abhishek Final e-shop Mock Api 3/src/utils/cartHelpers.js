export const getNextQuantity = (item, change) => {
  const stock = Number(item.stock) > 0 ? Number(item.stock) : Infinity;
  return Math.min(stock, Math.max(1, Number(item.quantity || 1) + change));
};
