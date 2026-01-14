// ---------------- FIREBASE IMPORTS ----------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";


// ---------------- FIREBASE CONFIG ----------------
const firebaseConfig = {
  apiKey: "AIzaSyALKSjoollMHkehHuETcJA-sJcjBSohaqQ",
  authDomain: "herspace-bf93d.firebaseapp.com",
  projectId: "herspace-bf93d",
  storageBucket: "herspace-bf93d.appspot.com",
  messagingSenderId: "823872177774",
  appId: "1:823872177774:web:54dccdc78797b41c8b087f"
};

// ---------------- INITIALIZE ----------------
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(
  app,
  "https://herspace-bf93d-default-rtdb.asia-southeast1.firebasedatabase.app"
);


// ---------------- AUTH ----------------
signInAnonymously(auth)
  .then(() => {
    console.log("Anonymous user signed in");
  })
  .catch((error) => {
    console.error("Auth error:", error);
  });

// ---------------- DOM ELEMENTS ----------------
const postBtn = document.getElementById("postBtn");
const emotionSelect = document.getElementById("emotion");
const messageInput = document.getElementById("message");
const postsDiv = document.getElementById("posts");

// ---------------- POST MESSAGE ----------------
postBtn.addEventListener("click", () => {
  console.log("Post button clicked");

  const emotion = emotionSelect.value;
  const message = messageInput.value.trim();

  if (emotion === "") {
    alert("Please select an emotion");
    return;
  }

  if (message === "") {
    alert("Message cannot be empty");
    return;
  }

  const postsRef = ref(db, "posts");

  push(postsRef, {
    emotion: emotion,
    message: message,
    createdAt: Date.now()
  })
    .then(() => {
      console.log("Post saved to database");
      messageInput.value = "";
    })
    .catch((error) => {
      console.error("Database error:", error);
    });
});

// ---------------- READ POSTS LIVE ----------------
const postsRef = ref(db, "posts");

const ONE_DAY = 24 * 60 * 60 * 1000;

onValue(postsRef, (snapshot) => {
  postsDiv.innerHTML = "";

  const now = Date.now();

  snapshot.forEach((childSnapshot) => {
    const post = childSnapshot.val();
    const postId = childSnapshot.key;

    // 🧹 AUTO DELETE OLD POSTS
    if (now - post.createdAt > ONE_DAY) {
      const postRef = ref(db, `posts/${postId}`);
      remove(postRef);
      return;
    }

    // 🖥️ SHOW VALID POSTS
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <strong>${post.emotion}</strong><br>
      ${post.message}
    `;

    postsDiv.prepend(div);
  });
});
// ==================== MOOD ANALYTICS ====================

const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

const topMoodEl = document.getElementById("topMood");
const moodListEl = document.getElementById("moodList");

onValue(postsRef, (snapshot) => {
  const now = Date.now();
  const moodCounts = {};

  snapshot.forEach((childSnapshot) => {
    const post = childSnapshot.val();

    // Only consider last 7 days
    if (now - post.createdAt <= ONE_WEEK) {
      const emotion = post.emotion;

      moodCounts[emotion] = (moodCounts[emotion] || 0) + 1;
    }
    aiSummaryEl.textContent = generateAISummary(moodCounts);

  });

  // If no data
  if (Object.keys(moodCounts).length === 0) {
    topMoodEl.textContent = "No data yet 🌱";
    moodListEl.innerHTML = "";
    return;
  }

  // Find most common emotion
  let topEmotion = "";
  let maxCount = 0;

  for (const emotion in moodCounts) {
    if (moodCounts[emotion] > maxCount) {
      maxCount = moodCounts[emotion];
      topEmotion = emotion;
    }
  }

  // Update UI
  topMoodEl.textContent = `${topEmotion} (${maxCount} times)`;

  moodListEl.innerHTML = "";
  for (const emotion in moodCounts) {
    const li = document.createElement("li");
    li.textContent = `${emotion}: ${moodCounts[emotion]}`;
    moodListEl.appendChild(li);
  }
});
// ==================== AI-STYLE WEEKLY SUMMARY ====================

const aiSummaryEl = document.getElementById("aiSummary");

function generateAISummary(moodCounts) {
  const emotions = Object.keys(moodCounts);

  if (emotions.length === 0) {
    return "There isn’t enough data yet, but this space is here whenever you’re ready 🌱";
  }

  // Sort emotions by frequency
  emotions.sort((a, b) => moodCounts[b] - moodCounts[a]);

  const primary = emotions[0];
  const secondary = emotions[1];

  let summary = "";

  // Base emotion interpretation
  if (primary === "Overwhelmed") {
    summary = "This week feels heavy, and you may have been carrying a lot emotionally.";
  } else if (primary === "Lonely") {
    summary = "You might have been feeling disconnected or needing more warmth and understanding.";
  } else if (primary === "Angry") {
    summary = "There seems to be frustration or bottled-up feelings seeking release.";
  } else if (primary === "Hopeful") {
    summary = "There’s a sense of optimism and strength showing through this week.";
  } else {
    summary = `This week was emotionally centered around feeling ${primary.toLowerCase()}.`;
  }

  // Add secondary emotion nuance
  if (secondary) {
    summary += ` At the same time, moments of ${secondary.toLowerCase()} appeared too.`;
  }

  // Emotional diversity insight
  if (emotions.length >= 3) {
    summary += " Your emotions were quite varied, which shows emotional awareness and honesty.";
  }

  // Gentle closing
  summary += " Be kind to yourself — feeling deeply is not a weakness 💜";

  return summary;
}

