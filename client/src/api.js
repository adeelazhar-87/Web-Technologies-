const BASE = "http://localhost:3000/api/v1";
export async function api(path, { method = "GET", body } = {}) {
  const token = sessionStorage.getItem("token");
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(body && { "Content-Type": "application/json" }), ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error || `HTTP ${res.status}`);
  return json;
}
