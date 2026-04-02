// Base API client — single place for all fetch logic.
// All API calls go through here so headers, error handling,
// and base URL are never duplicated across the codebase.

async function request(endpoint, options = {}) {
  const res = await fetch(endpoint, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const error = new Error(body.error || `Request failed: ${res.status}`);
    error.status = res.status;
    throw error;
  }

  return res.json();
}

export const apiClient = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, data) => request(endpoint, { method: 'POST', body: JSON.stringify(data) }),
};
