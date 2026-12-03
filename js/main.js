(() => {
  const config = window.BAIHS_CONFIG || {};
  const navItems = [
    ["Home", "index.html"], ["About Us", "about.html"],
    ["Academics", "academics.html"], ["TVE", "tve.html"],
    ["Rural Farm School", "rural-farm-school.html"],
    ["News", "news.html"], ["Personnel", "personnel.html"],
    ["Gallery", "gallery.html"], ["Resources", "resources.html"],
    ["Contact", "contact.html"]
  ];
  const current = location.pathname.split("/").pop() || "index.html";
  const nav = document.querySelector("[data-site-nav]");
  if (nav) {
    nav.innerHTML = navItems.map(([label, href]) =>
      `<a href="${href}" ${current === href ? 'aria-current="page"' : ""}>${label}</a>`
    ).join("");
  }

  const year = document.querySelectorAll("[data-current-year]");
  year.forEach(el => el.textContent = new Date().getFullYear());

  const schoolName = document.querySelectorAll("[data-school-name]");
  schoolName.forEach(el => el.textContent = config.schoolName || "Balbalan Agro-Industrial High School");

  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-site-nav]");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("is-open", !expanded);
    });
  }

  const announcementContainer = document.querySelector("[data-announcements]");
  if (announcementContainer) {
    const announcements = window.BAIHS_ANNOUNCEMENTS || [];
    announcementContainer.innerHTML = announcements.map(item => `
      <article class="card announcement-card">
        <div class="card-meta"><span>${escapeHTML(item.category)}</span><span>${escapeHTML(item.date)}</span></div>
        <span class="sample-tag">${escapeHTML(item.tag || "NOTICE")}</span>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.excerpt)}</p>
      </article>`).join("");
  }

  const searchForm = document.querySelector("[data-search-form]");
  if (searchForm) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      const input = searchForm.querySelector("input");
      const q = (input?.value || "").trim().toLowerCase();
      const result = document.querySelector("[data-search-result]");
      if (!result) return;
      if (!q) { result.textContent = "Enter a keyword to search this page."; return; }
      const matches = [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main a")]
        .filter(el => el.textContent.toLowerCase().includes(q));
      result.innerHTML = matches.length
        ? `<strong>${matches.length} matching item(s) on this page:</strong><ul>${matches.slice(0, 12).map(el => `<li>${escapeHTML(el.textContent.trim().slice(0, 180))}</li>`).join("")}</ul>`
        : "No matching text found on this page. Try another keyword.";
    });
  }

  document.querySelectorAll("[data-lightbox]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const src = link.getAttribute("href");
      const alt = link.querySelector("img")?.alt || "School gallery image";
      const dialog = document.querySelector("[data-lightbox-dialog]");
      if (!dialog) return;
      dialog.querySelector("img").src = src;
      dialog.querySelector("img").alt = alt;
      if (typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  const closeDialog = document.querySelector("[data-lightbox-close]");
  if (closeDialog) closeDialog.addEventListener("click", () => closeDialog.closest("dialog").close());

  const topButton = document.querySelector("[data-back-to-top]");
  if (topButton) {
    window.addEventListener("scroll", () => topButton.classList.toggle("visible", window.scrollY > 450));
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }
})();