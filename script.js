// @ts-nocheck

const tituloCancion = document.querySelector(".reproductor-musica h1");
const nombreArtista = document.querySelector(".reproductor-musica p");

const imagenCancion = document.querySelector(".imagen-cancion");
const audioCancion = document.querySelector("#cancion");
const progresoBarra = document.querySelector("#barra-progreso");

const botonAnterior = document.querySelector(".anterior");
const botonReproducirYPausar = document.querySelector(".reproducir-pausar");
const iconoControl = document.querySelector("#icono-control");
const botonSiguiente = document.querySelector(".siguiente");

// Estado global de reproducción
const estadoReproduccion = {
  reproduciendo: false,
  tiempoActual: 0,
  duracion: 0,
};

const canciones = [
  {
    titulo: "No te olvides de poner el WHERE en el DELETE FROM",
    artista: "Jorge Rubira",
    imagen: "img/Caratulas/no-te-olvides.png",
    archivo: "./music/No te olvides de poner el Where en el Delete From .mp3",
  },
  {
    titulo: "Resolví el Problema",
    artista: "ManzDev",
    imagen: "img/Caratulas/rubber-duck.png",
    archivo: "./music/resolvi el problema.mp3",
  },
  {
    titulo: "Siebel CRM",
    artista: "Los firuletes del .sif",
    imagen: "img/klipartz.com.png",
    archivo: "./music/Siebel CRM.mp3",
  },
];

let indexCurrentSong = 1;

// 🔧 helper para manejar la animación
function actualizarAnimacion() {
  if (
    estadoReproduccion.reproduciendo &&
    canciones[indexCurrentSong].imagen === "img/klipartz.com.png"
  ) {
    imagenCancion.classList.add("girar");
  } else {
    imagenCancion.classList.remove("girar");
  }
}

function cargarCancion(index) {
  const cancion = canciones[index];
  tituloCancion.innerHTML = `<span>${cancion.titulo}</span>`;
  nombreArtista.textContent = cancion.artista;
  imagenCancion.src = cancion.imagen;
  audioCancion.src = cancion.archivo;

  // esperar a que cargue la canción
  audioCancion.addEventListener(
    "loadeddata",
    () => {
      if (estadoReproduccion.reproduciendo) {
        audioCancion.play();
      }
      actualizarAnimacion();
    },
    { once: true }
  );
}

botonReproducirYPausar.addEventListener("click", () => {
  if (audioCancion.paused) {
    audioCancion.play();
    iconoControl.classList.add("bi-pause-circle");
    iconoControl.classList.remove("bi-play-circle");

    estadoReproduccion.reproduciendo = true;
    estadoReproduccion.duracion = audioCancion.duration;
    estadoReproduccion.tiempoActual = audioCancion.currentTime;
  } else {
    audioCancion.pause();
    iconoControl.classList.remove("bi-pause-circle");
    iconoControl.classList.add("bi-play-circle");

    estadoReproduccion.reproduciendo = false;
  }

  actualizarAnimacion();
});

audioCancion.addEventListener("ended", () => {
  indexCurrentSong = (indexCurrentSong + 1) % canciones.length;
  cargarCancion(indexCurrentSong);
});

audioCancion.addEventListener("timeupdate", () => {
  if (!audioCancion.paused && audioCancion.duration > 0) {
    const progreso = (audioCancion.currentTime / audioCancion.duration) * 100;
    progresoBarra.value = progreso.toFixed(2);
    progresoBarra.style.background = `linear-gradient(to right, var(--intermedio) 0%, var(--intermedio) ${progreso}%, var(--grisTransparente) ${progreso}%)`;
  }
});

progresoBarra.addEventListener("input", () => {
  //Actualizamos el tiempo actual de la canción
  audioCancion.currentTime =
    (progresoBarra.value / 100) * audioCancion.duration;
});

botonAnterior.addEventListener("click", () => {
  indexCurrentSong =
    (indexCurrentSong - 1 + canciones.length) % canciones.length;
  progresoBarra.value = 0;
  cargarCancion(indexCurrentSong);
});

botonSiguiente.addEventListener("click", () => {
  indexCurrentSong = (indexCurrentSong + 1) % canciones.length;
  progresoBarra.value = 0;
  cargarCancion(indexCurrentSong);
});

cargarCancion(indexCurrentSong);
