const menuToggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  });
}

const archiveEntries = [
  {
    type: "Proceso",
    title: "Diseñar desde los recursos disponibles",
    description: "Diagnóstico, capacidad y decisiones operativas."
  },
  {
    type: "Aprendizaje",
    title: "Construir sin quemar al equipo",
    description: "Impacto sostenible y crecimiento pragmático."
  },
  {
    type: "Conversación",
    title: "Tecnología con dimensión humana",
    description: "Herramientas digitales al servicio de los proyectos."
  }
];

const archiveFeed = document.querySelector("#archive-feed");

if (archiveFeed) {
  archiveEntries.forEach((entry) => {
    const article = document.createElement("article");
    article.className = "archive-card";

    const type = document.createElement("small");
    type.textContent = entry.type;

    const title = document.createElement("h3");
    title.textContent = entry.title;

    const description = document.createElement("p");
    description.textContent = entry.description;

    article.append(type, title, description);
    archiveFeed.append(article);
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
