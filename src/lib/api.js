import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const TOKEN_KEY = 'propshare_token';

const client = axios.create({ baseURL: API_BASE });

// Attach the stored JWT to every request.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Unwrap the backend envelope { success, data, message } into the data payload.
client.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && typeof body === 'object' && 'success' in body) {
      response.data = body.data !== undefined ? body.data : null;
      response.dataEnvelope = body;
    }
    return response;
  },
  (error) => {
    const body = error.response && error.response.data;
    if (body && body.success === false && body.error) {
      const err = new Error(body.error.message || 'Request failed');
      err.status = error.response.status;
      err.code = body.error.code;
      err.details = body.error.details;
      throw err;
    }
    throw error;
  }
);

function unwrap(response) {
  if (response.dataEnvelope && response.dataEnvelope.success === false) {
    throw new Error(response.dataEnvelope.error ? response.dataEnvelope.error.message : 'Request failed');
  }
  return response.data;
}

export async function apiGet(url) {
  return unwrap(await client.get(url));
}

export async function apiPost(url, body, extraHeaders) {
  return unwrap(await client.post(url, body, { headers: extraHeaders }));
}

export async function apiPatch(url, body) {
  return unwrap(await client.patch(url, body));
}

async function unwrapResponse(response) {
  return unwrap(response);
}

export default client;
