import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

//ACCUEIL
//Animations de la section lancement
export function gsapAnimations() {
  if (document.querySelector("#stat_1")) {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#stat_1",
          start: "top 90%",
          end: "top 50%",
          scrub: true,
        },
      })
      .from("#stat_1", { x: -200, opacity: 0 })
      .from("#stat_2", { x: 200, opacity: 0 }, "<");
  }

  //JEU
  //Animation des cartes
  if (document.querySelector("#cartes")) {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#cartes",
          start: "top 70%",
        },
      })
      .from("#etage3", { y: 100, opacity: 0, duration: 0.5 })
      .from("#etage2", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2")
      .from("#etage1", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2")
      .from("#finalboss", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2");
  }

  //Animation des cartes du magasin
  if (document.querySelector("#cartes_magasin")) {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#cartes_magasin",
          start: "top 70%",
        },
      })
      .from("#magasin1", { y: 100, opacity: 0, duration: 0.5 })
      .from("#magasin2", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2");
  }

  //TOUTE LES PAGES
  // Animation de Cloche dans le footer
  if (document.querySelector("#cloche")) {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "footer",
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      })
      .from("#cloche", { x: -500, opacity: 0 });
  }

  //Animation et son lorsque Cloche est cliquée
  const cloche = document.querySelector("#cloche");
  const sonCloche = document.querySelector("#sonCloche");
  if (cloche) {
    cloche.addEventListener("click", () => {
      gsap.to(window, { scrollTo: 0, duration: 1, ease: "power2.inOut" });
      sonCloche.currentTime = 0;
      sonCloche.play();
      sonCloche.volume = 0.4;
    });
  }
}
