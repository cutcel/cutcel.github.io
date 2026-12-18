/* EDITE AQUI: "id" é o código do vídeo no YouTube (o que vem depois de v= no link).
   Para adicionar um projeto, copie uma linha. */
var VIDEOS = [
  { id: "wbhDJNDiOWg", titulo: "NOWAY: Respondendo Comentários", info: "Edição completa com decupagem, zoons, legendas e efeitos especiais para dar mais dinâmica ao vídeo" },
  { id: "Uvar1esuNI0", titulo: "NOWAY: Blackfriday", info: "Edição completa com decupagem, zoons, legendas e efeitos especiais para dar mais dinâmica ao vídeo" },
  { id: "w-PrgGH4U2w", titulo: "BEST FINISH AUTOBODY", info: "Trabalho completo de edição realizado para uma empresa Americana de reparo automotivo" },
  { id: "wRrCIdrgeNM", titulo: "BRUNO MONTEZE - CARBOIDRATOS", info: "Esse projeto veio de uma edição de vídeo longo com +2h de arquivo bruto no qual foi trasnformado em um vlog completo de 30 minutos para o YouTube com mais 3 Shorts " },
  { id: "ZznUMM_G4uQ", titulo: "SANKOFA BISTRÔ", info: "Captação e edição de imagens realizada para o restaurante SANKOFA BISTRÔ" }
];


var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var player = document.getElementById("player");
var grid = document.getElementById("grid");

function thumb(v) { return "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg"; }
function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
function mark(i) {
  Array.prototype.forEach.call(grid.children, function (c, k) {
    c.setAttribute("aria-current", k === i ? "true" : "false");
  });
}

/* Mostra só a capa; o vídeo do YouTube só carrega no clique (site mais leve) */
function showPoster(i) {
  var v = VIDEOS[i];
  player.innerHTML =
    '<button class="poster" type="button" style="background-image:url(' + thumb(v) + ')" aria-label="Assistir ' + esc(v.titulo) + '">' +
    '<span class="play"></span><b>' + esc(v.titulo) + '</b><i>' + esc(v.info) + '</i></button>';
  player.firstChild.onclick = function () { play(i); };
  mark(i);
}
function play(i) {
  var v = VIDEOS[i];
  player.innerHTML =
    '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) +
    '?autoplay=1&rel=0&modestbranding=1" title="' + esc(v.titulo) +
    '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  mark(i);
}

VIDEOS.forEach(function (v, i) {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "card reveal";
  b.style.setProperty("--d", (i * 0.1) + "s");
  b.innerHTML =
    '<div class="thumb" style="background-image:url(' + thumb(v) + ')"><i></i></div>' +
    '<div class="info"><strong>' + esc(v.titulo) + '</strong><small>' + esc(v.info) + '</small></div>';
  b.onclick = function () {
    play(i);
    player.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };
  /* efeito de inclinação 3D seguindo o mouse */
  if (!reduce) {
    b.addEventListener("mousemove", function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg");
      b.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 10 + "deg");
    });
    b.addEventListener("mouseleave", function () {
      b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg");
    });
  }
  grid.appendChild(b);
});
showPoster(0);

/* título animado palavra por palavra */
(function () {
  var h = document.getElementById("headline");
  var n = 0;
  function wrap(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (c) {
      if (c.nodeType === 3) {
        var frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t.trim()) { frag.appendChild(document.createTextNode(t)); return; }
          var s = document.createElement("span");
          s.className = "w"; s.textContent = t;
          s.style.animationDelay = (0.15 + n++ * 0.08) + "s";
          frag.appendChild(s);
        });
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1) { wrap(c); }
    });
  }
  wrap(h);
})();

/* aparece ao rolar a página */
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); if (e.target.querySelector("[data-count]")) count(e.target); }
  });
}, { threshold: 0.15 });
Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el, k) {
  if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", "0s");
  io.observe(el);
});

/* contadores animados */
function count(root) {
  Array.prototype.forEach.call(root.querySelectorAll("[data-count]"), function (el) {
    var to = +el.dataset.count, suf = el.dataset.suffix || "", t0 = null;
    if (reduce) { el.textContent = to + suf; return; }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* barra de progresso e menu com vidro ao rolar */
var bar = document.getElementById("progress"), topbar = document.getElementById("top-bar");
window.addEventListener("scroll", function () {
  var h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  topbar.classList.toggle("scrolled", h.scrollTop > 20);
}, { passive: true });
