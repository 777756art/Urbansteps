export function getProductRating(productId: string) {
  let hash = 0;
  for (let i = 0; i < productId.length; i++) {
    hash = (hash * 31 + productId.charCodeAt(i)) >>> 0;
  }
  const rating = Math.min(4 + (hash % 10) / 10, 5); // 4.0 - 4.9
  const reviews = 20 + (hash % 280); // 20 - 299
  return { rating, reviews };
}
