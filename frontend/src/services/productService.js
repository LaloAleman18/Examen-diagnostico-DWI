const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/productos';

async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    const errorMessage = data.errors ? data.errors.join(' ') : data.message;
    throw new Error(errorMessage || 'Ocurrió un error en la petición.');
  }

  return data;
}

export async function getProducts() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

export async function createProduct(product) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(product)
  });

  return handleResponse(response);
}

export async function updateProduct(id, product) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(product)
  });

  return handleResponse(response);
}

export async function deleteProduct(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  return handleResponse(response);
}
