const API_URL = process.env.NEXT_PUBLIC_ASSISTANT_API_URL?.replace(/\/$/, "");

function requestUrl(path) {
  return API_URL ? `${API_URL}/api${path}` : null;
}

function errorMessage(detail) {
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail)) {
    const messages = detail.map((item) => item?.msg).filter(Boolean);
    if (messages.length) return messages.join(" ");
  }
  return "The request could not be completed. Please try again.";
}

export function isApiConfigured() {
  return Boolean(API_URL);
}

export async function requestJson(path, options = {}) {
  const url = requestUrl(path);
  if (!url) {
    throw new Error("The backend API is not configured yet. Please use the email or WhatsApp options on this page.");
  }

  const { method = "GET", body, headers = {}, ...fetchOptions } = options;
  const response = await fetch(url, {
    ...fetchOptions,
    method,
    headers: {
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...headers,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(errorMessage(result.detail));
  }

  return result;
}

export function postJson(path, payload) {
  return requestJson(path, { method: "POST", body: payload });
}

export function deleteJson(path) {
  return requestJson(path, { method: "DELETE" });
}
