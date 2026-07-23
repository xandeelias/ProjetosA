const minuteEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const millisecondsEl = document.querySelector("#milliseconds");
const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const resumeBtn = document.querySelector("#resumeBtn");
const resetBtn = document.querySelector("#resetBtn");
const backBtn = document.querySelector("#backBtn")

let interval;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let running = false;
let paused = false;

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resumeBtn.addEventListener("click", resumeTimer);
resetBtn.addEventListener("click", resetTimer);
backBtn.addEventListener("click", backTimer);
window.addEventListener("keydown", (event) => {
    if (event.code == "Space") {
        event.preventDefault();
        toggleTimer();
    }
    if (event.code == "KeyQ" && running) {
        event.preventDefault();
        backTimer();
    }
    if (event.code == "KeyE") {
        event.preventDefault();
        resetTimer();
    }
});

function formatTime(time){
    return time < 10 ? `0${time}` : time;
}
function formatMilliseconds(time){
    return time < 100 ? `${time}`.padStart(3, "0") : time;
}
function startTimer(){
    if (running) return;
    running = true;
    paused = false;

    interval = setInterval(() =>{
        if(!paused){
            milliseconds += 10;
            if(milliseconds == 1000){
                seconds++;
                milliseconds = 0;
            }
            if(seconds == 60){
                minutes++;
                seconds = 0;
            }
            minuteEl.textContent = formatTime(minutes);
            secondsEl.textContent = formatTime(seconds);
            millisecondsEl.textContent = formatMilliseconds(milliseconds);
        }
    }, 10);
    startBtn.style.display = "none"
    pauseBtn.style.display = "block"
    resumeBtn.style.display = "block"
    resetBtn.style.display = "block"
    backBtn.style.display = "block"
}
function pauseTimer(){
    paused = true;
}
function resumeTimer(){
    paused = false;
}
function resetTimer(){
    clearInterval(interval);
    running = false;
    paused = false;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    minuteEl.textContent = "00";
    secondsEl.textContent = "00";
    millisecondsEl.textContent = "000";

    setTimeout(() => {
        startTimer();
    }, 700);
}
function backTimer(){
    clearInterval(interval);
    running = false;
    paused = false;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    minuteEl.textContent = "00"
    secondsEl.textContent = "00"
    millisecondsEl.textContent = "000"

    startBtn.style.display = "block"
    pauseBtn.style.display = "none"
    resumeBtn.style.display = "none"
    resetBtn.style.display = "none"
    backBtn.style.display = "none"
}
function toggleTimer() {
    if (!running) {
        startTimer();
    } else if (paused) {
        resumeTimer();
    } else {
        pauseTimer();
    }
}