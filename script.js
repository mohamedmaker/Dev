const root = document.body;
const themeToggle = document.getElementById("themeToggle");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const projectCount = document.getElementById("projectCount");

const THEME_STORAGE_KEY = "portfolio-theme";

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  if (themeToggle) {
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
};

const initialTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}

const setProjectCount = () => {
  if (projectCount) {
    projectCount.textContent = String(projectCards.length);
  }
};

const filterProjects = (category) => {
  projectCards.forEach((card) => {
    const shouldShow = category === "all" || card.dataset.category === category;
    card.classList.toggle("hidden", !shouldShow);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    filterProjects(button.dataset.filter || "all");
  });
});

setProjectCount();
