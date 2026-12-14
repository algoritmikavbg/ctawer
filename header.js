// ===== Настройки шапки — меняем только здесь =====
const CLUB_NAME = "Настольный клуб тениса сетка";

// Список страниц: [имя файла, подпись в меню]
// Чтобы добавить страницу в меню — добавь одну строку в массив.
const PAGES = [
  ["index.html",  "Когда играем"],
  ["rule.html",   "Правило дня"],
  ["corner.html", "Теннисный уголок"]
];

// ===== Поиск элемента шапки =====
const headerEl = document.getElementById("shapka");
if (headerEl) {
  // ===== Логотип и название =====
  const logo = document.createElement("img");
  logo.src = "img/racket.svg";
  logo.alt = "";
  logo.className = "logo";
  headerEl.appendChild(logo);

  const title = document.createElement("h1");
  title.textContent = CLUB_NAME;
  headerEl.appendChild(title);

  // ===== Меню =====
  const nav = document.createElement("nav");
  nav.className = "tabs";

  // Текущая страница: последний элемент пути в адресе
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  for (const [file, label] of PAGES) {
    const link = document.createElement("a");
    link.href = file;
    link.textContent = label;
    link.className = "tab";
    if (file === currentPage) {
      link.classList.add("active");
    }
    nav.appendChild(link);
  }

  headerEl.appendChild(nav);
}1