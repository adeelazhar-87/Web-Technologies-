const $id = i => document.getElementById(i);
async function requestJSON(url, options) {
  let res;
  try { res = await fetch(url, options); } catch { throw new Error("Network failure. Check the server."); }
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  try { return await res.json(); } catch { throw new Error(`Invalid JSON from ${url}`); }
}
async function load() {
  $id("retry").hidden = true; $id("status").textContent = "Loading...";
  try {
    const [courses, settings] = await Promise.all([requestJSON("/api/courses"), requestJSON("settings.json")]);
    $id("course").replaceChildren(...courses.map(c => new Option(c.title, c.id)));
    $id("send").disabled = !settings.registrationOpen;
    $id("status").textContent = settings.registrationOpen ? "" : "Registration is closed.";
  } catch (err) { $id("status").textContent = err.message; $id("retry").hidden = false; }
}
$id("retry").addEventListener("click", load);
$id("f").addEventListener("submit", async e => {
  e.preventDefault();
  try {
    const saved = await requestJSON("/api/registrations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: $id("name").value, email: $id("email").value, course: $id("course").value }) });
    $id("status").textContent = `Created registration ${saved.id}.`;
  } catch (err) { $id("status").textContent = err.message; }
});
load();
