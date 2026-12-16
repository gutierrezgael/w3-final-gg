import "./style.css";
import "./contact.js";
import "./galerie.js"
import { gsapAnimations } from "./gsap.js";

gsapAnimations();

// Bouton de lecture pour la musique.
const musique = document.querySelector("#musique");

const btnLecture = document.querySelector("#btn-lecture");

const iconPlay = document.getElementById("play");

btnLecture.addEventListener("click", clickPlay);

function clickPlay() {
  if (musique.paused) {
    iconPlay.setAttribute("class", "icon-pause");
    musique.play();
    musique.volume = 0.4;
  } else {
    musique.pause();
    iconPlay.setAttribute("class", "icon-play");
  }
}

//Mémoire pour le thème et gestion du son de Cloche
const interrupteur = document.querySelector("#theme");
const sonCloche = document.querySelector("#sonCloche");

if (localStorage.getItem("theme") === "luxury") {
  interrupteur.checked = true;
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "luxury");
    sonCloche.currentTime = 0;
    sonCloche.play();
    sonCloche.volume = 0.4;
  } else {
    localStorage.setItem("theme", "retro");
    sonCloche.currentTime = 0;
    sonCloche.play();
    sonCloche.volume = 0.4;
  }
});



