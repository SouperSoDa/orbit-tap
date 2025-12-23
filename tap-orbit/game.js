let score = 0;
let taps = 0;
let spinSpeed = 2;

const scoreEl = document.getElementById("score");
const circle = document.getElementById("circle");
const interstitial = document.getElementById("interstitial");
const rewardBtn = document.getElementById("rewardBtn");
const tapSound = document.getElementById("tapSound");
const levelSound = document.getElementById("levelSound");

// High Score
let highScore = parseInt(localStorage.getItem("tapOrbitHighScore")) || 0;
const highScoreEl = document.createElement("p");
highScoreEl.textContent = `High Score: ${highScore}`;
document.body.insertBefore(highScoreEl, circle);

// Cookie logic
function acceptCookies() {
  document.getElementById("cookieNotice").style.display = "none";
  localStorage.setItem("cookiesAccepted", "yes");
}

window.addEventListener("load", () => {
  if (!localStorage.getItem("cookiesAccepted")) {
    document.getElementById("cookieNotice").style.display = "block";
  }
});

// Add score safely
function addScore(amount) {
  score += amount;
  scoreEl.textContent = score;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("tapOrbitHighScore", highScore);
    highScoreEl.textContent = `High Score: ${highScore}`;
  }

  if (score % 10 === 0) {
    spinSpeed = Math.max(0.5, spinSpeed - 0.2);
    circle.style.animation = `spin ${spinSpeed}s linear infinite`;
  }

  if (score % 25 === 0 && score !== 0) {
    levelSound.play();
    alert(`Great job! You reached ${score} points!`);
  }
}

// Tap
circle.addEventListener("click", () => {
  addScore(1);
  taps++;
  tapSound.play();

  if (taps === 30) {
    interstitial.style.display = "flex";
  }
});

// Idle points
setInterval(() => {
  addScore(1);
}, 1000);

// Reward
rewardBtn.addEventListener("click", () => {
  addScore(50);
  alert("Ad watched! +50 points");
});

// Close ad
function closeAd() {
  interstitial.style.display = "none";
}
