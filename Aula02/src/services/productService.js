const API_URL = 'https://dummyjson.com/products?limit=6';

export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Erro HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data.products;
}
