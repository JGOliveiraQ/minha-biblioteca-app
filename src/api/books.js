import { api } from './client';

function buildQuery({ status, search, sort } = {}) {
  const params = new URLSearchParams();

  if (status && status !== 'todos') params.set('status', status);
  if (search && search.trim()) params.set('search', search.trim());
  if (sort) params.set('sort', sort);

  const query = params.toString();
  return query ? `?${query}` : '';
}

export const booksApi = {
  list(params) {
    return api.request(`/api/books${buildQuery(params)}`);
  },

  stats() {
    return api.request('/api/books/stats');
  },

  create(payload) {
    return api.request('/api/books', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id, payload) {
    return api.request(`/api/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  remove(id) {
    return api.request(`/api/books/${id}`, { method: 'DELETE' });
  },
};
