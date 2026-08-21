const pages = document.querySelectorAll(".page");

function show(id) {

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

}


/* =========================
   BOOT SEQUENCE
========================= */

const bootLines = [
  "> Initializing special_day.exe",
  "> Checking memories...",
  "> Searching for something worth celebrating...",
  "> Found it.",
  "> Preparing surprise...",
  "> Access granted."
];

const bootText = document.getElementById("bootText");
const progressBar = document.getElementById("progressBar");
const percent = document.getElementById("percent");

let line = 0;

function boot() {

  if (line >= bootLines.length) {

    setTimeout(() => {
      show("unlock");
    }, 800);

    return;
  }

  const p = document.createElement("div");

  p.textContent = bootLines[line];

  bootText.appendChild(p);

  line++;

  let value = Math.floor(
    (line / bootLines.length) * 100
  );

  progressBar.style.width = value + "%";
  percent.textContent = value;

  setTimeout(boot, 650);
}

boot();


/* =========================
   UNLOCK
========================= */

document
  .getElementById("unlockBtn")
  .addEventListener("click", () => {

    show("question");

  });


/* =========================
   QUESTION
========================= */

const yesBtn =
  document.getElementById("yesBtn");

const noBtn =
  document.getElementById("noBtn");

const warning =
  document.getElementById("warning");

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", moveNoButton);

function moveNoButton() {

  const x =
    (Math.random() * 180) - 90;

  const y =
    (Math.random() * 100) - 50;

  noBtn.style.transform =
    `translate(${x}px, ${y}px)`;

  warning.textContent =
    "Nice try. 😌";

}

yesBtn.addEventListener("click", () => {

  show("countdown");

  startCountdown();

});


/* =========================
   COUNTDOWN
========================= */

function startCountdown() {

  const counter =
    document.getElementById("counter");

  let n = 3;

  counter.textContent = n;

  const timer =
    setInterval(() => {

      n--;

      if (n <= 0) {

        clearInterval(timer);

        show("birthday");

        startTyping();

        createConfetti(120);

        return;
      }

      counter.textContent = n;

    }, 900);

}


/* =========================
   TYPING EFFECT
========================= */

function startTyping() {

  const text =
    "Some days are ordinary. Today isn't.";

  const element =
    document.getElementById("typing");

  element.textContent = "";

  let i = 0;

  const typing =
    setInterval(() => {

      element.textContent += text[i];

      i++;

      if (i >= text.length) {
        clearInterval(typing);
      }

    }, 55);

}


/* =========================
   MESSAGE
========================= */

document
  .getElementById("messageBtn")
  .addEventListener("click", () => {

    show("letter");

  });


/* =========================
   FINAL
========================= */

document
  .getElementById("finalBtn")
  .addEventListener("click", () => {

    createConfetti(220);

    setTimeout(() => {
      show("final");
    }, 500);

  });


/* =========================
   REPLAY
========================= */

document
  .getElementById("replay")
  .addEventListener("click", () => {

    location.reload();

  });


/* =========================
   CONFETTI
========================= */

function createConfetti(amount) {

  const container =
    document.getElementById("confetti");

  const colors = [
    "#ff78b5",
    "#ffb8d7",
    "#9f7aea",
    "#ffffff",
    "#ffd166",
    "#70e1f5"
  ];

  for (let i = 0; i < amount; i++) {

    const piece =
      document.createElement("div");

    piece.className =
      "confetti-piece";

    piece.style.left =
      Math.random() * 100 + "%";

    piece.style.background =
      colors[
        Math.floor(
          Math.random() * colors.length
        )
      ];

    piece.style.transform =
      `rotate(${Math.random() * 360}deg)`;

    piece.style.setProperty(
      "--duration",
      (Math.random() * 2 + 2.5) + "s"
    );

    piece.style.animationDelay =
      Math.random() * .7 + "s";

    container.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 5000);

  }

}