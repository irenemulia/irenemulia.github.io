// Renders projects (projects.js), notes (posts.js) and photos (photos.js),
// plus the note reader, scroll animations, active nav and back-to-top button.

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = PROJECTS.map((p) => {
    const live = p.status === "Live";
    const links = [
      p.caseStudy && `<a class="btn btn-small btn-case" href="#case/${escapeHtml(p.slug)}">Behind the build →</a>`,
      p.demo && `<a class="btn btn-small" href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">Try it ↗</a>`,
      p.code && `<a class="btn btn-small" href="${escapeHtml(p.code)}" target="_blank" rel="noopener">Code ↗</a>`,
    ].filter(Boolean).join("");

    return `
      <article class="project reveal" style="--brand:${escapeHtml(p.brand)}">
        <div class="project-top">
          <img class="project-logo" src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.name)} logo" width="72" height="72">
          <span class="project-status ${live ? "live" : "wip"}">${escapeHtml(p.status)}</span>
        </div>
        <div class="project-body">
          <div class="project-head">
            <h3>${escapeHtml(p.name)}</h3>
            <span class="date">${escapeHtml(p.date)}</span>
          </div>
          <p class="pitch">${escapeHtml(p.pitch)}</p>
          <p>${escapeHtml(p.description)}</p>
          <ul class="tags">${p.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
          ${links ? `<div class="project-links">${links}</div>` : ""}
          ${p.demo || p.code ? "" : `<p class="soon mono">// prototype, not public yet</p>`}
        </div>
      </article>`;
  }).join("");
}

function renderNotes() {
  const list = document.getElementById("note-list");
  list.innerHTML = POSTS.map((post) => `
    <a class="note reveal" href="#note/${escapeHtml(post.slug)}">
      <span class="note-meta mono">${escapeHtml(post.date)}<b>${escapeHtml(post.tag)}</b></span>
      <span class="note-main">
        <strong>${escapeHtml(post.title)}</strong>
        <span>${escapeHtml(post.summary)}</span>
      </span>
      <span class="note-read" aria-hidden="true">Read →</span>
    </a>`).join("");
}

function renderPhotos() {
  if (!PHOTOS.length) return;
  document.getElementById("gallery").hidden = false;
  document.getElementById("gallery-grid").innerHTML = PHOTOS.map((ph) => `
    <figure>
      <img src="${escapeHtml(ph.src)}" alt="${escapeHtml(ph.caption || "Photo by Irene")}" loading="lazy">
      ${ph.caption ? `<figcaption>${escapeHtml(ph.caption)}</figcaption>` : ""}
    </figure>`).join("");
}

function noteHtml(post) {
  return `
    <p class="reader-meta">${escapeHtml(post.date)} · <b>${escapeHtml(post.tag)}</b></p>
    <h2 id="reader-title">${escapeHtml(post.title)}</h2>
    <div class="reader-body">${post.body.map((para) => `<p>${escapeHtml(para)}</p>`).join("")}</div>`;
}

function caseHtml(p) {
  const cs = p.caseStudy;
  const list = (items) => `<ul>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
  const links = [
    p.demo && `<a class="btn btn-small btn-primary" href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">Try it ↗</a>`,
    p.code && `<a class="btn btn-small" href="${escapeHtml(p.code)}" target="_blank" rel="noopener">Code ↗</a>`,
  ].filter(Boolean).join("");

  return `
    <div class="case" style="--brand:${escapeHtml(p.brand)}">
      <p class="reader-meta">Behind the build · <b>${escapeHtml(p.status)}</b> · ${escapeHtml(p.date)}</p>
      <div class="case-title">
        <img src="${escapeHtml(p.logo)}" alt="" width="56" height="56">
        <div>
          <h2 id="reader-title">${escapeHtml(p.name)}</h2>
          <p class="case-pitch">${escapeHtml(p.pitch)}</p>
        </div>
      </div>

      <div class="case-overview">
        <div><h4>Problem</h4><p>${escapeHtml(cs.problem)}</p></div>
        <div><h4>Who it's for</h4><p>${escapeHtml(cs.users)}</p></div>
        <div><h4>Goal</h4><p>${escapeHtml(cs.goal)}</p></div>
      </div>

      <h3 class="case-h">Requirements</h3>
      <div class="moscow">
        <div class="must"><h4>Must have</h4>${list(cs.must)}</div>
        <div class="should"><h4>Should have</h4>${list(cs.should)}</div>
        <div class="wont"><h4>Won't (for now)</h4>${list(cs.wont)}</div>
      </div>

      <h3 class="case-h">Key decisions</h3>
      <ol class="decisions">
        ${cs.decisions.map((d) => `<li><strong>${escapeHtml(d.title)}</strong><span>${escapeHtml(d.why)}</span></li>`).join("")}
      </ol>

      ${cs.validation ? `<h3 class="case-h">How I check it works</h3><p class="case-text">${escapeHtml(cs.validation)}</p>` : ""}
      ${cs.differently ? `<h3 class="case-h">What I'd do differently</h3><p class="case-text">${escapeHtml(cs.differently)}</p>` : ""}
      ${cs.next ? `<h3 class="case-h">What's next</h3><ol class="roadmap">${cs.next.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ol>` : ""}
      ${links ? `<div class="case-links">${links}</div>` : ""}
    </div>`;
}

// Notes (#note/slug) and case studies (#case/slug) open in a reader; the address can be shared as a link
// Count opened notes and case studies in GoatCounter (they don't change the page address)
function countView(path, title) {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path, title, event: true });
  }
}

function setupReader() {
  const reader = document.getElementById("reader");
  const content = document.getElementById("reader-content");
  let scrollBefore = 0;
  let returnTo = "#notes";

  const openFromHash = () => {
    const match = location.hash.match(/^#(note|case)\/(.+)$/);
    const slug = match && decodeURIComponent(match[2]);
    const item = match && (match[1] === "note"
      ? POSTS.find((p) => p.slug === slug)
      : PROJECTS.find((p) => p.slug === slug && p.caseStudy));
    if (!item) {
      if (reader.open) reader.close();
      return;
    }
    const isCase = match[1] === "case";
    content.innerHTML = isCase ? caseHtml(item) : noteHtml(item);
    reader.classList.toggle("reader-wide", isCase);
    returnTo = isCase ? "#projects" : "#notes";
    if (!reader.open) {
      scrollBefore = window.scrollY;
      reader.showModal();
    }
    reader.scrollTop = 0;
    countView(`${match[1]}/${slug}`, isCase ? `Behind the build: ${item.name}` : `Note: ${item.title}`);
  };

  const close = () => {
    if (reader.open) reader.close();
  };
  reader.addEventListener("close", () => {
    if (/^#(note|case)\//.test(location.hash)) {
      history.replaceState(null, "", location.pathname + location.search + returnTo);
      window.scrollTo(0, scrollBefore);
    }
  });
  document.getElementById("reader-close").addEventListener("click", close);
  reader.addEventListener("click", (e) => { if (e.target === reader) close(); });
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
}

// Fade elements in as they scroll into view
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
}

// Highlight the nav link of the section currently on screen
function setupActiveNav() {
  const links = [...document.querySelectorAll(".nav nav a")].filter((a) => a.getAttribute("href").startsWith("#"));
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("current", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && observer.observe(s));
}

// Nav shadow + back-to-top button after scrolling down
function setupScroll() {
  const nav = document.querySelector(".nav");
  const toTop = document.getElementById("to-top");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 10);
    toTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

renderProjects();
renderNotes();
renderPhotos();
setupReader();
setupReveal();
setupActiveNav();
setupScroll();
document.getElementById("year").textContent = new Date().getFullYear();
