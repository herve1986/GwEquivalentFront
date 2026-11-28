import { API_URL } from "./api";

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  // Token not valid or expired : desconnect user
  if (response.status === 401) {
    ["token", "username", "userId", "avatar"].forEach((key) =>
      localStorage.removeItem(key)
    );
    window.dispatchEvent(new Event("authChanged"));
  }

  return response;
}