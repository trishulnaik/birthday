const targetDate = new Date("December 21, 2026 00:00:00"); // Replace with your target date

/* ---------- Floating petals ---------- */
function startPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const container = document.getElementById("petals");
  const symbols = ["🌸", "🕊️", "✨", "💮", "🤍"];
  const count = window.innerWidth < 640 ? 8 : 14;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[i % symbols.length];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = 12 + Math.random() * 14 + "px";
    petal.style.animationDuration = 14 + Math.random() * 14 + "s";
    petal.style.animationDelay = -Math.random() * 20 + "s";
    container.appendChild(petal);
  }
}

/* ---------- Countdown ---------- */
const pad = (n) => String(n).padStart(2, "0");

function setUnit(id, value) {
  const el = document.getElementById(id);
  if (el.textContent === value) return;
  el.textContent = value;
  el.classList.remove("tick");
  void el.offsetWidth; // restart animation
  el.classList.add("tick");
}

function updateCountdown() {
  const diff = targetDate - new Date();
  if (diff <= 0) return false;

  const totalSeconds = Math.floor(diff / 1000);
  setUnit("cd-days", String(Math.floor(totalSeconds / 86400)));
  setUnit("cd-hours", pad(Math.floor(totalSeconds / 3600) % 24));
  setUnit("cd-mins", pad(Math.floor(totalSeconds / 60) % 60));
  setUnit("cd-secs", pad(totalSeconds % 60));
  return true;
}

/* ---------- Reveal ---------- */
function reveal() {
  const pageTitle = document.getElementById("pageTitle");
  pageTitle.innerHTML =
    '<span class="grad">Happy Birthday</span><br><span class="emoji">🎂</span> <span class="grad">Chichi</span> <span class="emoji">🎂</span>';
  pageTitle.classList.add("revealed");

  document.getElementById("birthday-message").innerText =
    "I honestly don't know what the right words are, so I'll keep it simple: I really like spending time with you. The conversations, the silly moments, even the ordinary days all feel a little brighter with you in them.\n\n" +
    "It's your birthday, and all I want is for you to keep smiling. Whatever the future holds, wherever life takes us, I hope that smile never leaves your face. You deserve every bit of happiness that comes your way.\n\n" +
    "Have the most wonderful day 🕊️✨🧿";

  document.getElementById("dog-gif").remove();
  document.getElementById("guessInfo").remove();
  document.getElementById("safeTimerDisplay").remove();
  document.querySelector(".eyebrow").textContent = "today is the day";

  const infoText = document.getElementById("info");
  infoText.hidden = false;
  infoText.innerText = `👇 click on the video 👇`;

  // Image
  const image = document.createElement("img");
  image.src = "image.webp";
  image.alt = "A special memory";
  image.loading = "lazy";
  document.getElementById("image-container").appendChild(image);

  // Video
  const videoContainer = document.createElement("div");
  videoContainer.id = "video-container";

  const video = document.createElement("video");
  video.src = "video.mp4";
  video.controls = true;
  video.playsInline = true;
  video.muted = true; // browsers only allow muted autoplay
  videoContainer.appendChild(video);

  const soundBtn = document.createElement("button");
  soundBtn.className = "sound-btn";
  soundBtn.type = "button";
  soundBtn.textContent = "🔊 Tap for sound";
  soundBtn.addEventListener("click", () => {
    video.muted = false;
    video.play();
    soundBtn.remove();
  });
  videoContainer.appendChild(soundBtn);

  video.addEventListener("volumechange", () => {
    if (!video.muted) soundBtn.remove();
  });
  video.addEventListener("play", () => {
    infoText.innerText = `🥳 Wish you a very Happy birthday 🥳`;
  });
  video.addEventListener("pause", () => {
    if (!video.ended) infoText.innerText = `👇 click on the video 👇`;
  });
  video.addEventListener("ended", () => {
    infoText.innerText = `🙏 God Bless You 💫`;
  });

  document.getElementById("videoPlaceHolder").appendChild(videoContainer);

  setTimeout(() => {
    video.play().catch(() => {});
  }, 2000);
}

/* ---------- Start ---------- */
startPetals();

if (updateCountdown()) {
  const intervalId = setInterval(() => {
    if (!updateCountdown()) {
      clearInterval(intervalId);
      reveal();
    }
  }, 1000);
} else {
  reveal();
}
