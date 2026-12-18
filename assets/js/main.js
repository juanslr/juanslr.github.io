/* =========================================================
   Pinta el contenido de data.js y añade las interacciones.
   ========================================================= */
{
  const D = window.CV;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = D.profile;

  /* ---------- Datos generales ---------- */
  $("#status").textContent = P.status;
  $("#location").textContent = P.location;
  $("#focus").textContent = P.focus;
  $("#cvLink").href = P.cv;
  const now = new Date();
  $("#rev").textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}`;
  $("#year").textContent = now.getFullYear();

  /* ---------- Perfil ---------- */
  $("#about").innerHTML = D.about.map((p, i) => `<p class="rv" style="--d:${i * .06}s">${esc(p)}</p>`).join("");
  $("#langs").innerHTML = D.languages.map((l) => `${esc(l.title)} <span class="mono">${esc(l.level)}</span>`).join("<br>");
  $("#mailAddr").textContent = P.email;
  $("#liLink").href = P.linkedin;
  $("#ghLink").href = P.github;

  /* ---------- Versión imprimible ---------- */
  $("#pExp").innerHTML = D.experience.map((j) => `<li><time>${esc(j.date)}</time><div><h3>${esc(j.role)}</h3><p class="org">${esc(j.company)} · ${esc(j.detail)}</p><ul class="tasks">${j.tasks.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div></li>`).join("");
  $("#pEdu").innerHTML = D.education.map((e) => `<li><time>${esc(e.date)}</time><div><h3>${esc(e.title)}</h3><p class="org">${esc(e.org)}</p></div></li>`).join("");
  $("#pCerts").innerHTML = D.certs.map((c) => `<li><b>${esc(c.title)}</b><span>${esc(c.org)} · ${esc(c.date)}</span></li>`).join("");
  $("#pSkills").innerHTML = D.skills.map((g) => `<li><b>${esc(g.group)}</b><span>${g.items.map(esc).join(", ")}</span></li>`).join("");

  /* ---------- Copiar correo ---------- */
  const ok = $("#copyOk");
  $("#copyMail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(P.email);
      ok.textContent = `Copiado: ${P.email}`;
    } catch {
      ok.textContent = P.email;
      const r = document.createRange(); r.selectNodeContents(ok);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    }
    clearTimeout(ok._t);
    ok._t = setTimeout(() => { ok.textContent = ""; }, 4000);
  });

  /* ---------- Gráfica de la carrera profesional ---------- */
  const START = 2019, END = 2027;              // años del eje
  const span = END - START;
  const pos = (y) => ((y - START) / span) * 100;

  // Una fila por experiencia y por estudio; las certificaciones se agrupan por entidad.
  const items = [
    ...D.experience.map((j) => ({
      kind: j.type === "practicas" ? "prac" : "exp", from: j.from, to: j.to, label: j.company,
      meta: `${j.type === "practicas" ? "Prácticas" : "Experiencia"} · ${j.date}`, title: j.role, org: `${j.company} · ${j.detail}`, list: j.tasks, skills: j.skills || []
    })),
    ...D.education.map((e) => ({
      kind: "edu", from: e.from, to: e.to, label: e.short || e.title.replace("Técnico Superior en ", ""),
      meta: `Formación · ${e.date}`, title: e.title, org: e.org, list: [], skills: e.skills || []
    }))
  ];
  const byOrg = {};
  D.certs.forEach((c) => { (byOrg[c.org] = byOrg[c.org] || []).push(c); });
  Object.entries(byOrg).forEach(([org, list]) => {
    const ats = list.map((c) => c.at);
    items.push({
      kind: "cert", from: Math.min(...ats), to: Math.max(...ats), label: org, marks: [...new Set(ats)],
      meta: `Certificaciones · ${org}`, title: list.length > 1 ? `${list.length} certificaciones` : list[0].title, org,
      list: list.map((c) => `${c.title} — ${c.date}`),
      skills: [...new Set(list.flatMap((c) => c.skills || []))]
    });
  });
  items.sort((a, b) => a.from - b.from || a.to - b.to);

  const years = Array.from({ length: span }, (_, i) => START + i);
  $("#chart").innerHTML = items.map((x, i) => {
    const d = `--d:${.15 + i * .07}s`;
    const shape = x.kind === "cert"
      ? x.marks.map((m) => `<span class="mark" style="left:${pos(m)}%;${d}"></span>`).join("")
      : `<span class="bar ${x.kind}" style="left:${pos(x.from)}%;width:${Math.max(pos(x.to) - pos(x.from), 2.5)}%;${d}"></span>`;
    return `
      <div class="row" role="option" aria-selected="false" tabindex="-1" data-i="${i}">
        <span class="row__label">${esc(x.label)}</span>
        <span class="row__track">${shape}</span>
      </div>`;
  }).join("") + `
    <div class="row row--axis" aria-hidden="true">
      <span></span>
      <span class="row__track">${years.map((y, i) => `<span class="yr" style="left:${((i + .5) / span) * 100}%">’${String(y).slice(2)}</span>`).join("")}</span>
    </div>
    <div class="chart__now" aria-hidden="true"><span class="today" style="left:${pos(Math.min(now.getFullYear() + now.getMonth() / 12, END))}%"><span>hoy</span></span></div>`;

  // Nivel de cada competencia: cuántas etapas la han trabajado hasta ese momento
  const MAX = 5, seen = {};
  items.forEach((x) => {
    x.levels = x.skills.map((k) => {
      seen[k] = (seen[k] || 0) + 1;
      return { name: k, level: Math.min(seen[k], MAX), isNew: seen[k] === 1 };
    });
  });
  const dots = (n) => `<span class="lvl" role="img" aria-label="Nivel ${n} de ${MAX}">${Array.from({ length: MAX }, (_, i) => `<i class="${i < n ? "f" : ""}"></i>`).join("")}</span>`;

  // Todos los detalles se pintan a la vez, uno encima de otro: el panel
  // toma la altura del más largo y no cambia de tamaño al pasar el ratón.
  const detail = $("#detail");
  detail.innerHTML = items.map((x) => `
    <div class="detail__item" aria-hidden="true">
      <p class="detail__meta mono"><span class="k ${x.kind}"></span>${esc(x.meta)}</p>
      <h3>${esc(x.title)}</h3>
      <p class="detail__org">${esc(x.org)}</p>
      <div class="detail__grid${x.list.length ? "" : " solo"}">
        ${x.list.length ? `<div class="detail__text"><ul class="tasks">${x.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
        ${x.levels.length ? `<div class="detail__skills">
          <p class="lab mono">Competencias técnicas</p>
          <ul class="skills">${x.levels.map((k) => `<li><span class="sk">${esc(k.name)}${k.isNew ? ` <b class="new">New</b>` : ""}</span>${dots(k.level)}</li>`).join("")}</ul>
        </div>` : ""}
      </div>
    </div>`).join("");
  const panels = [...detail.children];
  const rows = [...document.querySelectorAll("#chart .row[data-i]")];
  let current = -1;
  const select = (idx, focus) => {
    if (idx < 0 || idx >= rows.length || idx === current) { if (focus) rows[idx]?.focus(); return; }
    current = idx;
    rows.forEach((r, i) => {
      const on = i === idx;
      r.classList.toggle("on", on);
      r.setAttribute("aria-selected", String(on));
      r.tabIndex = on ? 0 : -1;
    });
    panels.forEach((d, i) => { d.classList.toggle("on", i === idx); d.setAttribute("aria-hidden", String(i !== idx)); });
    if (focus) rows[idx].focus();
  };
  rows.forEach((r, i) => {
    r.addEventListener("mouseenter", () => select(i));
    r.addEventListener("click", () => select(i));
    r.addEventListener("focus", () => select(i));
    r.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(Math.min(i + 1, rows.length - 1), true); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(Math.max(i - 1, 0), true); }
    });
  });
  // Al cargar se muestra la etapa más reciente
  const latest = items.reduce((b, x, i) => ((x.kind === "exp" || x.kind === "prac") && (b < 0 || x.from > items[b].from) ? i : b), -1);
  select(latest >= 0 ? latest : rows.length - 1);

  /* ---------- Aparición al hacer scroll ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".rv").forEach((el) => revealObs.observe(el));
}
