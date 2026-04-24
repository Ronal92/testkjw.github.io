const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

const initial = saved || (prefersDark ? "dark" : "light");
setTheme(initial);

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  localStorage.setItem("theme", next);
});

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

document.getElementById("year").textContent = new Date().getFullYear();
