/* Soft Spot Button · uso: <a data-cx="soft-spot-button" href="#" data-icone="seta">Texto</a> */
(function () {
  var IC = {"seta": "M5 12h14M13 6l6 6-6 6", "mais": "M12 5v14M5 12h14", "brilho": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", "coracao": "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z", "enviar": "M21 3L10 14M21 3l-7 18-4-7-7-4z", "baixar": "M12 4v12M6 10l6 6 6-6M5 20h14"};
  function svg(n, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (IC[n] || IC[Object.keys(IC)[0]]) + '"/></svg>'; }
  function preparar(el) {
    var o = el.dataset, st = el.style; el.classList.add("cx-soft-spot-button");
    if (o.lado === "esquerda") el.classList.add("is-esquerda");
    [["cor", "--cx-sp-fundo"], ["corTexto", "--cx-sp-texto"], ["corSpot", "--cx-sp-spot"], ["corSpotHover", "--cx-sp-spot-hover"], ["corIcone", "--cx-sp-icone"]].forEach(function (p) { if (o[p[0]]) st.setProperty(p[1], o[p[0]]); });
    if (o.spot) st.setProperty("--cx-sp-tam", parseFloat(o.spot) + "px");
    el.innerHTML = '<span class="cx-sp-rotulo">' + el.innerHTML + '</span><span class="cx-sp-spot" aria-hidden="true">' + svg(o.icone || "seta") + "</span>";
  }
  function iniciar() { document.querySelectorAll('[data-cx="soft-spot-button"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
