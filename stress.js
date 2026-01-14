// ==========================
// 🌿 Stress Relief Logic
// ==========================

// 🌬️ Breathing
const breathBtn = document.getElementById("breathBtn");
const breathCircle = document.getElementById("breathCircle");
const breathText = document.getElementById("breathText");

let breathing = false;

breathBtn.onclick = () => {
  if (breathing) return;
  breathing = true;

  breathText.textContent = "Inhale…";
  breathCircle.classList.add("inhale");

  setTimeout(() => {
    breathText.textContent = "Hold…";
  }, 4000);

  setTimeout(() => {
    breathText.textContent = "Exhale…";
    breathCircle.classList.remove("inhale");
    breathCircle.classList.add("exhale");
  }, 6000);

  setTimeout(() => {
    breathText.textContent = "You did well 🌿";
    breathCircle.classList.remove("exhale");
    breathing = false;
  }, 10000);
};

// 🫧 Grounding
const groundSteps = [
  "Name 5 things you can see 👀",
  "Name 4 things you can feel ✋",
  "Name 3 things you can hear 👂",
  "Name 2 things you can smell 👃",
  "Name 1 thing you can taste 👅"
];

let groundIndex = 0;
const groundText = document.getElementById("groundText");
const groundBtn = document.getElementById("groundBtn");

groundBtn.onclick = () => {
  groundIndex++;
  if (groundIndex >= groundSteps.length) {
    groundText.textContent = "You are grounded. You’re okay 💜";
    groundBtn.disabled = true;
    return;
  }
  groundText.textContent = groundSteps[groundIndex];
};

// 📝 Stress dump
const stressInput = document.getElementById("stressInput");
const releaseBtn = document.getElementById("releaseBtn");
const releaseMsg = document.getElementById("releaseMsg");

releaseBtn.onclick = () => {
  stressInput.value = "";
  releaseMsg.textContent = "You don’t have to carry it alone 🤍";
};
