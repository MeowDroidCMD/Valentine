export function initPetals() {
  const canvas = document.getElementById("petalCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let petals = [];
  const count = window.innerWidth < 768 ? 20 : 50;

  class Petal {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 8 + 4;
      this.speed = Math.random() * 1 + 0.5;
      this.angle = Math.random() * 360;
      this.opacity = Math.random();
    }
    update() {
      this.y += this.speed;
      this.x += Math.sin(this.angle);
      if (this.y > canvas.height) this.y = 0;
    }
    draw() {
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = "#8B0000";
      ctx.beginPath();
      ctx.ellipse(this.x, this.y, this.size, this.size / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < count; i++) {
    petals.push(new Petal());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}
