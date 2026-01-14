// ==========================
// 🌸 BloomBuddy – Games Logic
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  const flower = document.getElementById("flower");
  const streakEl = document.getElementById("streak");
  const moodText = document.getElementById("flowerMood");

  const waterBtn = document.getElementById("waterBtn");
  const sunBtn = document.getElementById("sunBtn");
  const kindBtn = document.getElementById("kindBtn");

  // 🛑 Safety check
  if (!flower || !waterBtn || !sunBtn || !kindBtn) {
    console.error("BloomBuddy elements not found");
    return;
  }

  // 🌱 Streak
  let streak = Number(localStorage.getItem("streak")) || 0;
  streakEl.textContent = streak;

  // 🎶 Chime
  const chime = new Audio(
    "https://cdn.pixabay.com/download/audio/2022/03/15/audio_8e6f7f2f4a.mp3"
  );
  chime.volume = 0.3;

  function growFlower() {
    const scale = 1 + Math.min(streak * 0.03, 0.3);
    flower.style.transform = `scale(${scale})`;
  }

  function resetState() {
    flower.className = "";
  }

  growFlower();

  // 💧 WATER
  waterBtn.addEventListener("click", () => {
    resetState();
    flower.classList.add("happy");
    moodText.textContent = "Ahh~ I feel refreshed 💧🌸";

    streak++;
    localStorage.setItem("streak", streak);
    streakEl.textContent = streak;
    growFlower();
  });

  // ☀️ SUNLIGHT
  sunBtn.addEventListener("click", () => {
    resetState();
    flower.classList.add("hopeful");
    moodText.textContent = "So warm and cozy ☀️✨";
  });

  // 💬 KIND WORDS
  kindBtn.addEventListener("click", () => {
    resetState();
    flower.classList.add("loved");
    moodText.textContent = "That made me glow 💖";
    chime.play();
  });
});
