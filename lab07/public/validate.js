const form = document.getElementById("form"), list = document.getElementById("list");
function validate(f) {
  const e = {};
  if (f.fullName.trim().length < 2) e.fullName = "Enter a name of 2+ characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email.";
  if (!/^[1-4][A-Z]{2}\d{2}[A-Z]{2}\d{3}$/.test(f.code.trim())) e.code = "Use the format 1AB23CD456.";
  if (!f.programme) e.programme = "Choose a programme.";
  const p = f.password;
  if (!(p.length >= 10 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /\d/.test(p) && /[!@#$%]/.test(p) && !/\s/.test(p))) e.password = "10+ chars with upper, lower, digit, !@#$% and no spaces.";
  if (f.confirm !== p) e.confirm = "Passwords must match.";
  return e;
}
form.addEventListener("submit", ev => {
  ev.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const errors = validate(data);
  form.querySelectorAll("[data-err]").forEach(s => s.textContent = errors[s.dataset.err] || "");
  if (Object.keys(errors).length) return;
  const { password, confirm, tags, ...safe } = data;
  safe.tags = tags.split(/\s*[,;]\s*/).map(t => t.trim()).filter(Boolean);
  const li = document.createElement("li"), text = document.createElement("span"), btn = document.createElement("button");
  li.className = "list-group-item d-flex justify-content-between";
  text.textContent = JSON.stringify(safe);
  btn.textContent = "Remove"; btn.className = "btn btn-sm btn-danger";
  li.append(text, btn); list.append(li); form.reset();
});
list.addEventListener("click", ev => { if (ev.target.matches("button")) ev.target.closest("li").remove(); });
