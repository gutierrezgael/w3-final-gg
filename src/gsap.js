import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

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
if (document.querySelector("#cartes")) {
  gsap.timeline({
    scrollTrigger: {
      trigger: "#cartes",
      start: "top 70%"
    }
  })
    .from("#etage3", { y: 100, opacity: 0, duration: 0.5 })
    .from("#etage2", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2")
    .from("#etage1", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2")
    .from("#finalboss", { y: 100, opacity: 0, duration: 0.5 }, "-=0.2")
}

const cloche = document.querySelector("#cloche");

if (cloche) {
  cloche.addEventListener("click", () => {
    gsap.to(window, { scrollTo: 0, duration: 1, ease: "power2.inOut" });
  });
}

}
