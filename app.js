(() => {
  const C = window.MEFS || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = innerWidth < 760;

  /* ---------- abertura com a logo ---------- */
  const loader = $("#loader"), barra = $("#loader-barra");
  const inicio = performance.now(), MIN = calmo ? 300 : 1900;
  let pronto = false, pct = 0;
  const encher = () => {
    if (!loader) return;
    const alvo = pronto ? 100 : Math.min(88, (performance.now() - inicio) / MIN * 88);
    pct += (alvo - pct) * .12; barra.style.transform = `scaleX(${pct / 100})`;
    if (pronto && pct > 99.2) return sair();
    requestAnimationFrame(encher);
  };
  const sair = () => {
    loader.classList.add("saindo");
    document.body.classList.remove("carregando");
    setTimeout(() => document.body.classList.add("pronto"), 250);
    setTimeout(() => loader.remove(), 1300);
  };
  const aoCarregar = () => setTimeout(() => { pronto = true; }, Math.max(0, MIN - (performance.now() - inicio)));
  if (document.readyState === "complete") aoCarregar(); else addEventListener("load", aoCarregar);
  setTimeout(() => { pronto = true; }, 4500); // nunca prende a pessoa
  requestAnimationFrame(encher);

  /* ---------- ícones das redes ---------- */
  const IC = {
    instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" class="cheio"/></svg>',
    soundcloud: '<svg viewBox="0 0 24 24"><path d="M2.5 15.5v-2.5M5.5 16.5v-5.5M8.5 16.5V9M11.5 16.5V7.2a5 5 0 0 1 5.9 3.9 3 3 0 1 1 .6 5.4h-6.5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.2A8.2 8.2 0 1 1 8.4 19z"/><path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.6.3-1.6.4-3.2-.4a9 9 0 0 1-3.7-3.7c-.8-1.6-.7-2.6-.4-3.2z" class="cheio"/></svg>'
  };
  $$(".rede-ic").forEach(s => { s.innerHTML = IC[s.dataset.ic] || ""; s.setAttribute("aria-hidden", "true"); });

  /* ---------- links e contatos (vêm do config.js) ---------- */
  const links = {
    whatsapp: C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C.mensagem || "")}` : "",
    instagram: C.instagram || "",
    soundcloud: C.soundcloud || "",
    fotos: C.fotos || "",
    presskit: C.presskit || ""
  };
  $$("[data-link]").forEach(a => {
    const url = links[a.dataset.link];
    if (url) a.href = url; else (a.closest("li") || a).remove();
  });
  $$("[data-texto]").forEach(a => { if (C[a.dataset.texto]) a.textContent = C[a.dataset.texto]; });

  /* ---------- aviso ---------- */
  const aviso = $("#aviso");
  let tAviso;
  const avisar = txt => {
    aviso.textContent = txt; aviso.classList.add("mostra");
    clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove("mostra"), 2600);
  };

  /* ---------- fundo global: o mouse chega às partículas mesmo por cima do conteúdo ---------- */
  const fundo = $("#fundo-global");
  if (fundo && !celular) {
    addEventListener("pointermove", e => {
      fundo.dispatchEvent(new PointerEvent("pointermove", { clientX: e.clientX, clientY: e.clientY }));
    }, { passive: true });
    document.addEventListener("pointerleave", () => fundo.dispatchEvent(new PointerEvent("pointerleave")));
  }
  if (celular) { const ff = $("[data-cx=flow-field]"); if (ff) ff.dataset.particulas = "900"; }

  /* ---------- vidro: reflexo segue o mouse ---------- */
  $$(".vidro").forEach(v => v.addEventListener("pointermove", e => {
    const r = v.getBoundingClientRect();
    v.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
    v.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
  }));

  /* ---------- topo: fundo ao rolar + item ativo ---------- */
  const topo = $("#topo");
  const aoRolar = () => topo.classList.toggle("rolou", scrollY > 30);
  addEventListener("scroll", aoRolar, { passive: true }); aoRolar();
  const itens = $$(".menu a");
  const ioMenu = new IntersectionObserver(ents => ents.forEach(e => {
    if (e.isIntersecting) itens.forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  itens.map(a => $(a.getAttribute("href"))).filter(Boolean).forEach(s => ioMenu.observe(s));

  /* ---------- revelar ao rolar ---------- */
  const io = new IntersectionObserver(ents => ents.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".revela").forEach(el => io.observe(el));
  $$(".redes-cartoes .revela, .pilares li").forEach((el, i) => el.style.transitionDelay = (i % 4) * 90 + "ms");
  $$(".entra").forEach((el, i) => el.style.setProperty("--atraso", (i * 90 + 150) + "ms"));

  /* ---------- títulos: palavras sobem ao entrar ---------- */
  $$(".titulo").forEach(t => {
    let n = 0;
    [...t.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.append(w); return; }
          const s = document.createElement("span"); s.className = "palavra";
          const i = document.createElement("span"); i.textContent = w; i.style.transitionDelay = (n++ * 70) + "ms";
          s.append(i); frag.append(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeName === "I") {
        c.style.transitionDelay = (n++ * 70 + 120) + "ms";
      }
    });
    $$("i", t).forEach(i => { const ant = i.previousElementSibling; if (ant && ant.classList.contains("palavra")) ant.append(i); });
    t.classList.add("titulo-anim"); io.observe(t);
  });

  /* ---------- release: ler mais + copiar ---------- */
  const release = $("#release"), lerMais = $("#ler-mais");
  lerMais.addEventListener("click", () => {
    const aberto = release.classList.toggle("aberto");
    lerMais.setAttribute("aria-expanded", aberto);
    lerMais.textContent = aberto ? "Mostrar menos" : "Ler release completo";
  });
  $("#copiar-release").addEventListener("click", async () => {
    const texto = $$("p", release).map(p => p.textContent.trim()).join("\n\n");
    try { await navigator.clipboard.writeText(texto); avisar("Release copiado"); }
    catch { prompt("Copie o release:", texto); }
  });

  /* ---------- galeria: carrossel coverflow ---------- */
  const fotos = C.galeria || [];
  const car = $("#galeria-carrossel");
  if (car && fotos.length) {
    const cf = document.createElement("div");
    cf.dataset.cx = "coverflow-slideshow";
    Object.assign(cf.dataset, { inicio: "0", visiveis: celular ? "3" : "5", largura: celular ? "260" : "380", formato: "0.8", giro: "42", queda: "88", auto: "4.5" });
    cf.innerHTML = fotos.map((f, i) =>
      `<img data-item src="${f.src}" alt="${f.alt}" data-titulo="${f.titulo || "MEFS"}" data-etiqueta="${String(i + 1).padStart(2, "0")} / ${String(fotos.length).padStart(2, "0")}">`).join("");
    car.appendChild(cf);
  }

  /* ---------- onda sonora (barras, movimento lento) ---------- */
  const ondas = $$("canvas.onda").map(cv => {
    const n = +cv.dataset.barras || 100;
    const base = Array.from({ length: n }, (_, i) => {
      const x = i / (n - 1);
      return .12 + Math.pow(Math.sin(Math.PI * x), 1.4) * (.35 + .5 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .43)));
    });
    return { cv, ctx: cv.getContext("2d"), n, base, fase: Math.random() * 10 };
  });
  const medir = () => ondas.forEach(o => {
    const r = o.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    o.cv.width = r.width * d; o.cv.height = r.height * d; o.d = d;
  });
  medir(); addEventListener("resize", medir);
  const desenhar = t => {
    ondas.forEach(o => {
      const { ctx, cv, n, base } = o, W = cv.width, H = cv.height, passo = W / n, larg = Math.max(1, passo * .42);
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < n; i++) {
        const mov = calmo ? 1 : .75 + .25 * Math.sin(t / 900 + i * .35 + o.fase) * Math.cos(t / 1500 - i * .12);
        const h = Math.max(2 * o.d, base[i] * mov * H);
        const meio = Math.abs(i / (n - 1) - .5);
        ctx.fillStyle = meio < .24 ? `rgba(95,224,122,${.95 - meio * 2})` : `rgba(236,238,237,${.3 - meio * .3})`;
        ctx.fillRect(i * passo + (passo - larg) / 2, (H - h) / 2, larg, h);
      }
    });
    if (!calmo) requestAnimationFrame(desenhar);
  };
  desenhar(0);

  /* ---------- PDF ---------- */
  $("#salvar-pdf").addEventListener("click", () => {
    $$(".revela, .titulo").forEach(el => el.classList.add("visivel"));
    print();
  });
})();
