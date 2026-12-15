const targetDate = new Date("December 21, 2026 00:00:00"); // Replace with your target date
const CODE = "915";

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
    '<span class="grad">Happy Birthday</span><br><span class="emoji">🎂</span> <span class="grad">Pottieee</span> <span class="emoji">🎂</span>';
  pageTitle.classList.add("revealed");

  document.getElementById("birthday-message").innerText =
    "I know this is unexpected, and things between us have changed drastically. While I cherish the memories of our adventures together, I understand and respect your decision. I truly wish you all the happiness and success life has to offer. May your journey be filled with joy, love, and fulfillment. \n Goodbye 🦋✨🧿🧿🧿";

  document.getElementById("dog-gif").remove();
  document.getElementById("guessInfo").remove();
  document.getElementById("safeTimerDisplay").remove();
  document.querySelector(".eyebrow").textContent = "today is the day";

  const infoText = document.getElementById("info");
  infoText.hidden = false;
  infoText.innerText = `👇 click on the video 👇 code: ${CODE}`;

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
    infoText.innerText = `🥳 Wish you a very Happy birthday 🥳 code: ${CODE}`;
  });
  video.addEventListener("pause", () => {
    if (!video.ended) infoText.innerText = `👇 click on the video 👇 code: ${CODE}`;
  });
  video.addEventListener("ended", () => {
    infoText.innerText = `🙏 God Bless You 💫 code: ${CODE}`;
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
