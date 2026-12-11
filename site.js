/* Builds the shared top menu/footer from config.js and the Group list from
   group.js. You should not need to edit this file. */
(function () {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const link = (text, href, cls) => {
    const a = el("a", cls, text);
    a.href = href;
    return a;
  };

  /* ---------- Top menu, contact links, footer (from config.js) ---------- */
  if (typeof SITE !== "undefined") {
    const here = location.pathname.split("/").pop() || "index.html";

    const bar = document.getElementById("topbar");
    if (bar) {
      const wrap = el("div", "wrap topbar-inner");
      wrap.appendChild(link(SITE.name, "index.html", "brand"));
      const nav = el("nav");
      nav.setAttribute("aria-label", "Pages");
      SITE.pages.forEach((p) => {
        const a = link(p.title, p.file);
        if (p.file === here) { a.className = "current"; a.setAttribute("aria-current", "page"); }
        nav.appendChild(a);
      });
      wrap.appendChild(nav);
      bar.appendChild(wrap);
    }

    const social = document.getElementById("social");
    if (social) {
      const icons = (typeof ICONS !== "undefined") ? ICONS : {};
      const add = (label, icon, url) => {
        const a = link("", url);
        if (icons[icon]) {
          a.innerHTML = icons[icon];
          a.className = "icon-link";
          a.title = label;
          a.setAttribute("aria-label", label);
        } else {
          a.textContent = label;   // no icon by that name: show the text instead
        }
        social.appendChild(a);
      };
      if (SITE.email) add("Email: " + SITE.email, "email", "mailto:" + SITE.email);
      (SITE.links || []).forEach((l) => add(l.label, l.icon, l.url));
    }

    const foot = document.getElementById("footer");
    if (foot) {
      let text = "\u00a9 " + new Date().getFullYear() + " " + SITE.name;
      const mod = new Date(document.lastModified);
      if (!isNaN(mod))
        text += " \u00b7 Last updated " +
          mod.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      foot.textContent = text;
    }
  }

  /* ---------- Group list (group page) ---------- */
  const root = document.getElementById("group-list");
  if (!root || typeof GROUP === "undefined") return;


  const roles = (typeof GROUP_ROLES !== "undefined" ? GROUP_ROLES.slice() : []);
  GROUP.forEach((m) => { if (!roles.includes(m.role)) roles.push(m.role); });

  roles.forEach((role) => {
    // Members are shown alphabetically by last name, whatever their order in group.js.
    const lastName = (m) => m.name.trim().split(/\s+/).pop();
    const members = GROUP.filter((m) => m.role === role)
      .sort((a, b) => lastName(a).localeCompare(lastName(b)) || a.name.localeCompare(b.name));
    if (!members.length) return;

    root.appendChild(el("h3", "", role));
    const list = el("ul", "people");

    members.forEach((m) => {
      const li = el("li", "person");

      // Photo: m.photo if given in group.js, otherwise img/people/<name>.jpg
      // (e.g. "Theo O’Neill" -> img/people/theo-oneill.jpg). If that file
      // does not exist yet, a plain placeholder circle is shown.
      const slug = m.name.toLowerCase().normalize("NFD")
        .replace(/[\u0300-\u036f'’`.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const frame = m.url ? link("", m.url, "avatar") : el("span", "avatar");
      if (m.url) frame.setAttribute("aria-label", m.name);
      const img = el("img");
      img.alt = m.url ? "" : m.name;
      img.loading = "lazy";
      img.onerror = () => {
        img.remove();
        frame.classList.add("avatar-empty");
        frame.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.600 8 7z"/></svg>';
      };
      img.src = m.photo || ("img/people/" + slug + ".jpg");
      frame.appendChild(img);
      li.appendChild(frame);

      const body = el("div", "person-body");
      const name = el("div", "person-name");
      if (m.url) name.appendChild(link(m.name, m.url)); else name.textContent = m.name;
      body.appendChild(name);
      if (m.detail) body.appendChild(el("div", "person-meta", m.detail));
      li.appendChild(body);
      list.appendChild(li);
    });

    root.appendChild(list);
  });

  if (!root.children.length) root.appendChild(el("p", "muted", "Group members coming soon."));
})();
