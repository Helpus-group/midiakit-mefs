/* Social Icons Bar · uso: <nav data-cx="social-icons-bar"><a href="..." data-icone="instagram">Instagram</a></nav> */
(function () {
  var IC = {"site": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18", "instagram": "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM17 7v.01", "spotify": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM7.5 9.6c3-1 6.5-.7 9 .8M8 12.6c2.5-.7 5.2-.4 7.3.8M8.6 15.4c2-.5 4-.3 5.6.6", "soundcloud": "M3 15v2M6 13v4M9 11v6M12 9v8h6a3 3 0 0 0 0-6 5 5 0 0 0-6-2", "youtube": "M3 8.5A3.5 3.5 0 0 1 6.5 5h11A3.5 3.5 0 0 1 21 8.5v7a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 15.5zM10 9.5v5l4.5-2.5z", "tiktok": "M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.5 2.3 4 5 4", "whatsapp": "M4 20l1.3-3.9A8 8 0 1 1 8 19.1zM9.2 8.8c-.4 3.2 2.8 6.3 6 6l.6-1.6-2-1-1 .9a4 4 0 0 1-1.9-1.9l.9-1-1-2z", "email": "M4 6h16v12H4zM4 7l8 6 8-6", "x": "M5 4l14 16M19 4L5 20", "linkedin": "M7 10v7M7 7v.01M11 17v-7M11 13.5a3 3 0 0 1 6 0V17M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z", "facebook": "M15 4h-2a4 4 0 0 0-4 4v3H7v3h2v7h3v-7h2.5l.5-3h-3V8.5a1 1 0 0 1 1-1h2z"};
  function svg(n, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (IC[n] || IC[Object.keys(IC)[0]]) + '"/></svg>'; }
  var poucoMov = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function preparar(el) {
    var o = el.dataset, st = el.style, T = parseFloat(o.tamanho) || 50, vert = o.direcao === "vertical";
    el.classList.add("cx-social-icons-bar"); if (vert) el.classList.add("is-vertical");
    st.setProperty("--cx-sib-tam", T + "px"); if (o.padding) st.setProperty("--cx-sib-pad", parseFloat(o.padding) + "px");
    if (o.traco) st.setProperty("--cx-sib-traco", o.traco); if (o.raio) st.setProperty("--cx-sib-raio", parseFloat(o.raio) + "px"); if (o.espaco) st.setProperty("--cx-sib-espaco", parseFloat(o.espaco) + "px");
    var itens = [].slice.call(el.querySelectorAll("a, button"));
    itens.forEach(function (a) {
      var nome = a.textContent.trim(); a.classList.add("cx-sib-item"); if (nome && !a.getAttribute("aria-label")) a.setAttribute("aria-label", nome);
      if (/^https?:/.test(a.getAttribute("href") || "") && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; }
      a.innerHTML = (a.dataset.imagem ? '<img src="' + a.dataset.imagem + '" alt="">' : svg(a.dataset.icone || "site")) + (nome ? '<span class="cx-sib-dica" aria-hidden="true">' + nome + "</span>" : "");
    });
    if (poucoMov || o.lupa === "nao") return;
    el.addEventListener("pointermove", function (e) {
      itens.forEach(function (a) {
        var r = a.getBoundingClientRect(), d = vert ? Math.abs(e.clientY - (r.top + r.height / 2)) : Math.abs(e.clientX - (r.left + r.width / 2));
        var s = 1 + .32 * Math.max(0, 1 - d / (T * 2.2)); a.style.setProperty("--s", s.toFixed(3));
      });
    });
    el.addEventListener("pointerleave", function () { itens.forEach(function (a) { a.style.setProperty("--s", 1); }); });
  }
  function iniciar() { document.querySelectorAll('[data-cx="social-icons-bar"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
