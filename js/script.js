(() => {
  document.documentElement.classList.add("js");
  const $ = (s) => document.querySelector(s);

  // Menu mobile
  const button = $(".menu-btn"), menu = $("#menu");
  const setMenu = (open) => { menu.classList.toggle("open", open); button.setAttribute("aria-expanded", String(open)); };
  button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Photo de profil : le cadre "JM" reste visible si le fichier est absent
  const photo = $("#photo");
  const dropPhoto = () => photo.remove();
  if (photo.complete && !photo.naturalWidth) dropPhoto(); else photo.addEventListener("error", dropPhoto);

  // Certificats : l'image apparaît dès que le fichier existe
  document.querySelectorAll(".cert").forEach((figure) => {
    const img = new Image();
    const label = figure.querySelector("figcaption").textContent;
    img.alt = label;
    img.addEventListener("load", () => {
      const link = document.createElement("a");
      link.href = figure.dataset.src; link.target = "_blank"; link.rel = "noopener";
      link.setAttribute("aria-label", "Agrandir : " + label);
      link.append(img);
      const box = figure.querySelector(".cert-box");
      box.replaceChildren(link); box.classList.add("filled");
    });
    img.src = figure.dataset.src;
  });

  // Bouton CV : visible seulement si documents/CV.pdf existe
  fetch("documents/CV.pdf", { method: "HEAD" }).then((r) => {
    if (r.ok && (r.headers.get("content-type") || "").includes("pdf")) $("#cv-link").hidden = false;
  }).catch(() => {});

  // Coordonnées
  const icons = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    chat: '<path d="M3 21l1.7-4.8A8.500 8.500 0 1 1 8 19.4z"/><path d="M9 9c0 3.5 2.5 6 6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    facebook: '<path d="M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-2.5 0-4 1.5-4 4v3H8v3h3v8"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7v.01M12 17v-6m0 2.5c0-3.5 5-3.5 5 0V17"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"/>',
  };
  const c = window.CONFIG || {};
  [
    ["Téléphone", "phone", c.telephone && "tel:" + c.telephone, c.telephone],
    ["WhatsApp", "chat", c.whatsapp && "https://wa.me/" + c.whatsapp, "Démarrer une conversation"],
    ["E-mail", "mail", c.email && "mailto:" + c.email, c.email || "Adresse à compléter"],
    ["Facebook", "facebook", c.facebook, "Voir mon profil"],
    ["LinkedIn", "linkedin", c.linkedin, "Voir mon profil"],
    ["GitHub", "code", c.github, "Voir mes dépôts"],
  ].forEach(([name, icon, href, text]) => {
    if (!href && icon !== "mail") return;
    const li = document.createElement("li"), el = document.createElement(href ? "a" : "span");
    if (href) {
      el.href = href;
      if (href.startsWith("http")) { el.target = "_blank"; el.rel = "noopener"; }
    } else el.className = "pending";
    el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[icon]}</svg><span><b></b><small></small></span>`;
    el.querySelector("b").textContent = name;
    el.querySelector("small").textContent = text;
    li.append(el); $("#contacts").append(li);
  });

  // Formulaire
  const form = $("#contact-form"), status = $("#form-status");
  const rules = {
    name: [2, "Indiquez votre nom (2 caractères minimum)."],
    email: [5, "Indiquez une adresse e-mail valide."],
    subject: [3, "Indiquez un sujet (3 caractères minimum)."],
    message: [10, "Écrivez un message (10 caractères minimum)."],
  };
  const check = (field) => {
    const input = form.elements[field], [min, text] = rules[field], value = input.value.trim();
    const ok = value.length >= min && (field !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    input.setAttribute("aria-invalid", String(!ok));
    $("#" + field + "-error").textContent = ok ? "" : text;
    return ok;
  };
  Object.keys(rules).forEach((f) => form.elements[f].addEventListener("input", () => {
    if (form.elements[f].getAttribute("aria-invalid") === "true") check(f);
  }));
  const say = (text, kind) => { status.textContent = text; status.className = kind; };
  const failed = "L'envoi a échoué. Contactez-moi par WhatsApp ou par téléphone.";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const invalid = Object.keys(rules).filter((f) => !check(f));
    if (invalid.length) { form.elements[invalid[0]].focus(); return say("Vérifiez les champs signalés.", "ko"); }
    const send = form.querySelector("button[type=submit]");
    send.disabled = true; say("Envoi en cours…", "");
    try {
      const res = await fetch(form.getAttribute("action"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return say(data.error || failed, "ko");
      form.reset(); say("Merci ! Votre message a bien été envoyé.", "ok");
    } catch { say(failed, "ko"); }
    finally { send.disabled = false; }
  });

  // Navigation active et apparition douce
  const links = [...menu.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.hash === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section").forEach((s) => spy.observe(s));
    const show = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); show.unobserve(en.target); }
    }));
    document.querySelectorAll(".reveal").forEach((el) => show.observe(el));
  } else document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));

  $("#year").textContent = new Date().getFullYear();
})();
