// Get DOM elements
const displayEl = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

let timerInterval = null;     // will hold the interval ID
let startTime = null;         // timestamp when started (adjusted for paused time)
let elapsedTime = 0;          // total elapsed time in milliseconds

// Format a millisecond count into HH:MM:SS
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

// Update the display from elapsedTime
function updateDisplay() {
  displayEl.textContent = formatTime(elapsedTime);
}

// Start / resume the timer
function startTimer() {
  if (timerInterval) {
    // already running, do nothing
    return;
  }

  // Set startTime such that it accounts for time already elapsed
  startTime = Date.now() - elapsedTime;

  // Use interval to update elapsedTime and display frequently
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 1000 / 60);  // ~60 updates per second (for smoothness)
}

// Pause the timer
function stopTimer() {
  if (!timerInterval) {
    return;
  }
  clearInterval(timerInterval);
  timerInterval = null;
}

// Reset the timer back to zero
function resetTimer() {
  stopTimer();
  elapsedTime = 0;
  updateDisplay();
}

// Attach event listeners
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize display
updateDisplay();
