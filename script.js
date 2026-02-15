/* ----------------- SKY + STARS + FIREWORKS ----------------- */
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

const stars = [];
for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    a: Math.random()
  });
}

let particles = [];

function createFirework(x, y) {
  const colors = ["#ff4d4d", "#ffd32a", "#18dcff", "#7d5fff", "#32ff7e"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 80; i++) {
    const angle = (Math.PI * 2 * i) / 80;
    const speed = Math.random() * 5 + 2;
    particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 100, color });
  }
}

function animateSky() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Stars
  stars.forEach(s => {
    s.a += (Math.random() - 0.5) * 0.05;
    ctx.fillStyle = `rgba(255,255,255,${Math.max(0.2, s.a)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Fireworks
  particles.forEach((p, i) => {
    p.vy += 0.05;
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
    if (p.life <= 0) particles.splice(i, 1);
  });

  if (Math.random() < 0.03) createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.6);

  requestAnimationFrame(animateSky);
}

/* ----------------- MAIN ----------------- */
function startWish() {
  const name = nameInput.value.trim();
  if (!name) return alert("Please enter your name");

  formBox.style.display = "none";
  wishBox.style.display = "block";

  wishText.innerHTML = `🎉 Happy Birthday ${name}! 🎂`;
  dateText.innerHTML = `📅 ${new Date().toDateString()}`;

  animateSky();
  showBirthdayMessage();
  drawClock(); // stylish clock
  playYouTube();
}

/* ----------------- DELAYED MESSAGES ----------------- */
function showBirthdayMessage() {
  const messages = [
    "Life has its ups and downs but every moment counts!",
    "Be grateful for every good day and forget the bad ones.",
    "Welcome people who enter your life with a loving heart",
    "and stay away from what makes you sad."
  ];

  messageBox.innerHTML = "";
  messages.forEach((m, i) => {
    setTimeout(() => {
      const p = document.createElement("p");
      p.className = "messageLine";
      p.innerText = m;
      messageBox.appendChild(p);
    }, i * 2000);
  });
}

/* ----------------- YOUTUBE ----------------- */
function playYouTube() {
  const videoId = "8A0IU_JiJYk";
  ytPlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`;
}

/* ----------------- STYLISH ANALOG CLOCK ----------------- */
const clockCanvas = document.getElementById("clockCanvas");
const cctx = clockCanvas.getContext("2d");
const clockRadius = clockCanvas.width / 2;

function drawClock() {
  setInterval(() => {
    cctx.clearRect(0, 0, clockCanvas.width, clockCanvas.height);
    cctx.save();
    cctx.translate(clockRadius, clockRadius);

    // Clock border glow
    cctx.shadowBlur = 15;
    cctx.shadowColor = "gold";
    cctx.beginPath();
    cctx.arc(0, 0, clockRadius - 5, 0, Math.PI * 2);
    cctx.strokeStyle = "gold";
    cctx.lineWidth = 6;
    cctx.stroke();

    // Draw hour markers
    for (let i = 1; i <= 12; i++) {
      const angle = i * Math.PI / 6;
      const x = Math.cos(angle - Math.PI/2) * (clockRadius - 20);
      const y = Math.sin(angle - Math.PI/2) * (clockRadius - 20);
      cctx.fillStyle = "white";
      cctx.font = "14px Arial";
      cctx.textAlign = "center";
      cctx.textBaseline = "middle";
      cctx.fillText(i, x, y);
    }

    const now = new Date();
    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours() % 12;

    // Hour hand
    drawHand((hr + min / 60) * 30 * Math.PI/180, clockRadius*0.5, 6, "gold");

    // Minute hand
    drawHand((min + sec / 60) * 6 * Math.PI/180, clockRadius*0.7, 4, "#18dcff");

    // Second hand
    drawHand(sec * 6 * Math.PI/180, clockRadius*0.85, 2, "red");

    // Center
    cctx.beginPath();
    cctx.arc(0,0,6,0,Math.PI*2);
    cctx.fillStyle = "gold";
    cctx.fill();

    cctx.restore();
  }, 1000);
}

function drawHand(angle, length, width, color) {
  cctx.save();
  cctx.rotate(angle - Math.PI/2);
  cctx.beginPath();
  cctx.moveTo(0,0);
  cctx.lineTo(length,0);
  cctx.strokeStyle = color;
  cctx.lineWidth = width;
  cctx.shadowBlur = 10;
  cctx.shadowColor = color;
  cctx.lineCap = "round";
  cctx.stroke();
  cctx.restore();
}
