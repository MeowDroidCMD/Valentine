export function startCountdown() {
  const el = document.getElementById("countdown");
  const target = new Date("2026-07-01").getTime();

  setInterval(() => {
    const now = Date.now();
    const diff = target - now;

    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff/(1000*60*60))%24);
    const m = Math.floor((diff/(1000*60))%60);
    const s = Math.floor((diff/1000)%60);

    el.textContent = `${d} : ${h} : ${m} : ${s}`;
  }, 1000);
}
