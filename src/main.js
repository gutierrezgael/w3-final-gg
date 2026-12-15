import './style.css'
import "./contact.js"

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

const interrupteur = document.querySelector("#theme")

if (localStorage.getItem('theme') === 'luxury') {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'luxury')
  } else {
    localStorage.setItem('theme', 'bumblebee')
  }
})
