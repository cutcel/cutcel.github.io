/* EDITE AQUI: "id" é o código do vídeo no YouTube (o que vem depois de v= no link).
   Para adicionar um projeto, copie uma linha. */
var VIDEOS = [
  { id: "COLE_O_ID_AQUI", titulo: "Quase Terapia #01: livros e torta de limão", info: "Bruto de 1h para 3 min" },
  { id: "COLE_O_ID_AQUI", titulo: "Quase Terapia: guioza e viagem", info: "Bruto de 1h para 3 min" },
  { id: "COLE_O_ID_AQUI", titulo: "Projeto 3", info: "Descrição curta" }
];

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
    '<span class="play"></span><b>' + esc(v.titulo) + '</b><em>' + esc(v.info) + '</em></button>';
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
  b.className = "card";
  b.innerHTML =
    '<div class="thumb" style="background-image:url(' + thumb(v) + ')"><i></i></div>' +
    '<div class="info"><strong>' + esc(v.titulo) + '</strong><small>' + esc(v.info) + '</small></div>';
  b.onclick = function () {
    play(i);
    player.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  grid.appendChild(b);
});

showPoster(0);
