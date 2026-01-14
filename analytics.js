import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyALKSjoollMHkehHuETcJA-sJcjBSohaqQ",
  authDomain: "herspace-bf93d.firebaseapp.com",
  projectId: "herspace-bf93d",
  storageBucket: "herspace-bf93d.firebasestorage.app",
  messagingSenderId: "823872177774",
  appId: "1:823872177774:web:54dccdc78797b41c8b087f"
};



const app = initializeApp(firebaseConfig);
const db = getDatabase(
  app,
  "https://herspace-bf93d-default-rtdb.asia-southeast1.firebasedatabase.app"
);

const postsRef = ref(db, "posts");
const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

const topMoodEl = document.getElementById("topMood");
const moodListEl = document.getElementById("moodList");
const aiSummaryEl = document.getElementById("aiSummary");

onValue(postsRef, (snapshot) => {
  const moodCounts = {};
  const now = Date.now();

  snapshot.forEach(child => {
    const post = child.val();
    if (now - post.createdAt <= ONE_WEEK) {
      moodCounts[post.emotion] = (moodCounts[post.emotion] || 0) + 1;
    }
  });

  if (Object.keys(moodCounts).length === 0) {
    topMoodEl.textContent = "No data yet 🌱";
    aiSummaryEl.textContent = "Share your feelings to see patterns here 💜";
    return;
  }

  const sorted = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]);
  topMoodEl.textContent = `${sorted[0][0]} (${sorted[0][1]} times)`;

  moodListEl.innerHTML = "";
  sorted.forEach(([emotion, count]) => {
    const li = document.createElement("li");
    li.textContent = `${emotion}: ${count}`;
    moodListEl.appendChild(li);
  });

  aiSummaryEl.textContent =
    `This week, you mostly felt ${sorted[0][0].toLowerCase()}.
     Remember to be gentle with yourself 💜`;
});
