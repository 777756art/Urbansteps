export function getDiscount(price: number, compareAtPrice: number | null) {
  const onSale = compareAtPrice != null && Number(compareAtPrice) > Number(price);
  const discountPct = onSale
    ? Math.round((1 - Number(price) / Number(compareAtPrice)) * 100)
    : 0;
  return { onSale, discountPct };
}
