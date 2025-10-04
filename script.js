// Get elements from HTML
let timerDisplay = document.getElementById("timer-display");
let startBtn = document.getElementById("start-btn");
let stopBtn = document.getElementById("stop-btn");
let resetBtn = document.getElementById("reset-btn");
let lapBtn = document.getElementById("lap-btn"); // new lap button

// Time variables
let seconds = 0;
let milliseconds = 0;
let timerId = null; // learned about null from a video
let lapCount = 1; // to number laps

// Show time on screen
function updateTime() {
    let hours = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;
    let ms = milliseconds % 10; // only one digit for ms
    // Add leading zeros
    hours = hours < 10 ? "0" + hours : hours;
    mins = mins < 10 ? "0" + mins : mins;
    secs = secs < 10 ? "0" + secs : secs;
    timerDisplay.innerHTML = `${hours}:${mins}:${secs}.${ms}`;
}

// Record lap time
function addLap() {
    if (timerId != null) { // only add lap if timer is running
        let lapTime = timerDisplay.innerHTML; // get current time
        let lapDiv = document.createElement("div"); // make new div for lap
        lapDiv.className = "lap-item";
        lapDiv.innerHTML = `Lap ${lapCount}: ${lapTime}`; // show lap number and time
        document.getElementById("laps").appendChild(lapDiv);
        lapCount += 1; // increase lap number
    }
}

// Start the timer
function startTimer() {
    if (timerId == null) {
        timerId = setInterval(function() {
            milliseconds += 1; // increase ms
            if (milliseconds >= 10) { // reset ms every 10
                milliseconds = 0;
                seconds += 1;
            }
            updateTime();
        }, 100); // found 100ms is good for tenths
        startBtn.disabled = true; // disable start button
        lapBtn.disabled = false; // enable lap button
    }
}

// Stop the timer
function stopTimer() {
    if (timerId != null) {
        clearInterval(timerId);
        timerId = null;
        startBtn.disabled = false;
        lapBtn.disabled = true; // disable lap when stopped
    }
}

// Reset the timer
function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    seconds = 0;
    milliseconds = 0;
    lapCount = 1; // reset lap counter
    timerDisplay.innerHTML = "00:00:00.0";
    startBtn.disabled = false;
    lapBtn.disabled = true;
    document.getElementById("laps").innerHTML = ""; // clear laps
}

// Add button events
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);