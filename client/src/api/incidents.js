const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, method = 'GET', data) {
  const response = await fetch(base + path, {
    method,
    ...(data !== undefined && {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
  });
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.errors?.join(' ') || result.message || 'Request failed');
  }
  return result;
}

export const incidentsApi = {
  getAll: () => request('/incidents'),
  getById: (id) => request('/incidents/' + id),
  create: (data) => request('/incidents', 'POST', data),
  update: (id, data) => request('/incidents/' + id, 'PUT', data),
  delete: (id) => request('/incidents/' + id, 'DELETE')
};

