const API_URL = "http://localhost:3001/products";

// Get products from JSON Server
export async function getProducts() {
  const response = await fetch(API_URL);
  const products = await response.json();

  return products;
}
