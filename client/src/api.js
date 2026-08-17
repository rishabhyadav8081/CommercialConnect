export const API_URL = import.meta.env.VITE_API_URL || "/api";
export async function api(path, options = {}) {
  const { auth = "admin", ...fetchOptions } = options;
  const token = localStorage.getItem(auth === "user" ? "userToken" : "adminToken");
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...fetchOptions,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...fetchOptions.headers,
      },
    });
  } catch {
    throw new Error(
      "Cannot connect to the backend. Run npm run dev from the main project folder.",
    );
  }

  const data =
    response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 502 || response.status === 503) {
      throw new Error(
        "The backend is offline. Run npm run dev from the main project folder.",
      );
    }
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export async function downloadAdminFile(path) {
  const token = localStorage.getItem("adminToken");
  const response = await fetch(`${API_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || `Download failed (${response.status})`);
  }
  return response.blob();
}
