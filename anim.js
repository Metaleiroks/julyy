var audio = document.querySelector("#song");
var lyrics = document.querySelector("#lyrics");

var lyricsData = [
  { text: "Estas flores amarillas", time: 1 },
  { text: "son como ese tiro dorado en Genshin:", time: 5 },
  { text: "raras, especiales y llenas de emoción.", time: 10 },
  { text: "Así como en el juego siempre", time: 15 },
  { text: "encontramos tesoros inesperados,", time: 20 },
  { text: "tú eres una de las personas más valiosas", time: 25 },
  { text: "que he encontrado en mi camino.", time: 30 },
  { text: "Gracias por darle color", time: 35 },
  { text: "y alegría a mis días, July.", time: 40 }
];

// 1️⃣ Faz o áudio tocar automaticamente com uma tentativa segura
window.addEventListener("load", () => {
  audio.play().catch(() => {
    console.log("Autoplay bloqueado, esperando interação...");
    // 2️⃣ Se for bloqueado, qualquer toque inicia
    function playOnInteraction() {
      audio.play();
      window.removeEventListener("click", playOnInteraction);
      window.removeEventListener("touchstart", playOnInteraction);
    }
    window.addEventListener("click", playOnInteraction);
    window.addEventListener("touchstart", playOnInteraction);
  });
});

// Função de atualizar letras
function updateLyrics() {
  var time = audio.currentTime;
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 4
  );

  if (currentLine) {
    lyrics.style.opacity = 1;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

// Atualiza 10x por segundo
setInterval(updateLyrics, 100);

// Função para ocultar o título
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);
