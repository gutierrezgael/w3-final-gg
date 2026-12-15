import './style.css'
import "./contact.js"

// Bouton de lecture pour la musique.
const musique = document.querySelector("#musique")

const btnLecture = document.querySelector("#btn-lecture")

const iconPlay = document.getElementById("play")

btnLecture.addEventListener("click", clickPlay);

function clickPlay() {
    if (musique.paused) {
iconPlay.setAttribute("class", "icon-pause")
musique.play();
musique.volume = 0.4;
}
else {
    musique.pause();
    iconPlay.setAttribute("class", "icon-play")
    musique.pause();
}

}

//Mémoire pour le thème et gestion du son de Cloche
const interrupteur = document.querySelector("#theme")
const sonCloche = document.querySelector("#sonCloche")

if (localStorage.getItem('theme') === 'luxury') {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'luxury')
        sonCloche.currentTime = 0; 
        sonCloche.play();
    sonClocheOn.volume = 0.4;
  } else {
    localStorage.setItem('theme', 'bumblebee')
        sonCloche.currentTime = 0; 
        sonCloche.play();
    sonClocheOff.volume = 0.4;
  }
})

