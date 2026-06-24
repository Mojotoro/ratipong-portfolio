(function () {
  const projects = window.portfolioProjects || [];
  const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

  function projectUrl(id) {
    return `project.html?id=${encodeURIComponent(id)}`;
  }

  function renderPortfolioGrid() {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    const cards = projects.map((project) => `
      <a class="portfolio-card" href="${projectUrl(project.id)}" data-category="${project.category}">
        <div class="thumb">
          <img src="${project.cover}" alt="${project.title}">
        </div>
        <div class="card-body">
          <span>${project.category}</span>
          <h3>${project.title}</h3>
          <p>${project.location} · ${project.role}</p>
        </div>
      </a>
    `);

    grid.innerHTML = cards.join("");

    document.querySelectorAll(".filter-chip").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("active"));
        button.classList.add("active");

        document.querySelectorAll(".portfolio-card").forEach((card) => {
          const isVisible = filter === "all" || card.dataset.category === filter;
          card.style.display = isVisible ? "" : "none";
        });
      });
    });
  }

  function renderProjectDetail() {
    const root = document.getElementById("projectRoot");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || projects[0]?.id;
    const index = Math.max(0, projects.findIndex((item) => item.id === id));
    const project = projects[index] || projects[0];
    const nextProject = projects[(index + 1) % projects.length];

    if (!project) {
      root.innerHTML = `
        <section class="page-hero compact">
          <p class="eyebrow">Project</p>
          <h1>Project not found</h1>
          <p>กลับไปที่หน้ารวมผลงานเพื่อเลือกโปรเจกต์ใหม่</p>
          <a class="button primary" href="projects.html">Back to Portfolio</a>
        </section>
      `;
      return;
    }

    document.title = `${project.title} | Ratipong Kaewjaijong`;

    const gallery = project.images.map((image, imageIndex) => `
      <button class="gallery-tile" type="button" data-image="${image}">
        <img src="${image}" alt="${project.title} image ${imageIndex + 1}">
      </button>
    `);

    root.innerHTML = `
      <section class="detail-hero">
        <div class="detail-hero-copy">
          <p class="eyebrow">${project.category}</p>
          <h1>${project.title}</h1>
          <p>${project.summary}</p>
          <div class="hero-actions">
            <a class="button primary" href="projects.html">All Projects</a>
            <a class="button quiet dark" href="#gallery">View Gallery</a>
          </div>
        </div>
        <div class="detail-hero-media">
          <img src="${project.cover}" alt="${project.title}">
        </div>
      </section>

      <section class="project-meta" aria-label="Project information">
        <div>
          <small>Location</small>
          <strong>${project.location}</strong>
        </div>
        <div>
          <small>Role</small>
          <strong>${project.role}</strong>
        </div>
        <div>
          <small>Status</small>
          <strong>${project.status}</strong>
        </div>
        <div>
          <small>Category</small>
          <strong>${project.category}</strong>
        </div>
      </section>

      <section class="project-overview">
        <div>
          <p class="eyebrow">Overview</p>
          <h2>Design focus</h2>
        </div>
        <p>
          ${project.summary} งานนี้ถูกจัดอยู่ในหมวด ${project.category}
          โดยเน้นการสื่อสาร mood, function, material และการใช้งานจริงของพื้นที่
          ให้ชัดเจนตั้งแต่ขั้น design ไปจนถึงการประสานงานกับทีมที่เกี่ยวข้อง
        </p>
      </section>

      <section class="gallery-section" id="gallery">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Gallery</p>
            <h2>Project images</h2>
          </div>
        </div>
        <div class="gallery-grid">
          ${gallery.join("")}
        </div>
      </section>

      <section class="project-next">
        <div>
          <p>Next project</p>
          <a href="${projectUrl(nextProject.id)}">${nextProject.title}</a>
        </div>
        <a class="button primary" href="${projectUrl(nextProject.id)}">Next</a>
      </section>
    `;

    setupLightbox();
  }

  function setupLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const close = document.querySelector(".lightbox-close");
    if (!lightbox || !lightboxImage || !close) return;

    document.querySelectorAll(".gallery-tile").forEach((button) => {
      button.addEventListener("click", () => {
        lightboxImage.src = button.dataset.image;
        lightboxImage.alt = button.querySelector("img")?.alt || "Project image";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImage.src = transparentPixel;
    }

    close.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });
  }

  renderPortfolioGrid();
  renderProjectDetail();
})();
