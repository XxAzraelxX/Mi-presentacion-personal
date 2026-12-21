(() => {
  const cards = document.getElementById("projectCards");
  if (cards) {
    for (const project of portfolioProjects) {
      const link = document.createElement("a");
      link.className = "card-link";
      link.href = "proyecto.html?id=" + encodeURIComponent(project.id);
      const title = document.createElement("h3");
      title.textContent = project.title;
      const summary = document.createElement("p");
      summary.textContent = project.summary;
      link.append(title, summary);
      cards.append(link);
    }
  }

  // Mantener el menú accesible y cerrarlo al navegar en pantallas pequeñas.
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.setAttribute("aria-controls", "navLinks");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", String(navLinks.classList.contains("open")));
    });
    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const detail = document.getElementById("projectDetail");
  if (!detail) return;
  const id = new URLSearchParams(location.search).get("id");
  const project = portfolioProjects.find(item => item.id === id);
  if (!project) {
    document.getElementById("projectNotFound").hidden = false;
    return;
  }

  document.title = project.title + " | Mi Presentación";
  document.getElementById("projectTitle").textContent = project.title;
  document.getElementById("projectDescription").textContent = project.description;
  for (const feature of project.features) {
    const li = document.createElement("li");
    li.textContent = feature;
    document.getElementById("projectFeatures").append(li);
  }
  if (project.note) {
    const note = document.getElementById("projectNote");
    note.textContent = project.note;
    note.hidden = false;
  }

  const frame = document.getElementById("projectFrame");
  const browser = document.getElementById("projectBrowser");
  const fullscreen = document.getElementById("fullscreenPreview");
  const status = document.getElementById("previewStatus");
  document.getElementById("openProject").href = project.url;
  document.getElementById("projectDomain").textContent = new URL(project.url).hostname;
  frame.title = "Demostración: " + project.title;
  frame.src = project.url;
  detail.hidden = false;

  document.getElementById("reloadPreview").addEventListener("click", () => {
    frame.src = project.url;
    status.textContent = "Recargando la demostración…";
  });
  frame.addEventListener("load", () => { status.textContent = ""; });

  if (document.fullscreenEnabled && browser.requestFullscreen && document.exitFullscreen) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement === browser) await document.exitFullscreen();
        else await browser.requestFullscreen();
      } catch {
        status.textContent = "No se pudo cambiar a pantalla completa. Puedes abrir la aplicación en otra pestaña.";
      }
    });
    document.addEventListener("fullscreenchange", () => {
      fullscreen.textContent = document.fullscreenElement === browser ? "Salir de pantalla completa" : "Pantalla completa";
    });
  }
})();
