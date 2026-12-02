const API_URL = "http://localhost:3001/products";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      `Product API request failed with status ${response.status}`,
    );
  }

  return response;
}

export async function getProducts() {
  const response = await request(API_URL);
  return response.json();
}

export async function createProduct(product) {
  const response = await request(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return response.json();
}

export async function updateProduct(id, product) {
  const response = await request(`${API_URL}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return response.json();
}

export async function deleteProduct(id) {
  await request(`${API_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
