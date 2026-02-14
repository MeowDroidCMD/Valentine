import { initPetals } from "./canvas/petals.js";
import { startCountdown } from "./modules/countdown.js";

initPetals();
startCountdown();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
});

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});
