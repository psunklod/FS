let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let interval = null;
let isRunning = false;
let lapCount = 0;

const hoursSpan = document.getElementById('hours');
const minutesSpan = document.getElementById('minutes');
const secondsSpan = document.getElementById('seconds');
const millisecondsSpan = document.getElementById('milliseconds');

function formatTime(value) {
    return value < 10 ? '0' + value : value;
}

function updateDisplay() {
    hoursSpan.textContent = formatTime(hours);
    minutesSpan.textContent = formatTime(minutes);
    secondsSpan.textContent = formatTime(seconds);
    millisecondsSpan.textContent = formatTime(milliseconds);
}

function start() {
    if (isRunning) return;
    isRunning = true;
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const lapBtn = document.getElementById('lapBtn');
    startBtn.disabled = true;
    stopBtn.disabled = false;
    lapBtn.disabled = false;

    interval = setInterval(() => {
        milliseconds++;
        if (milliseconds === 100) {
            milliseconds = 0;
            seconds++;
        }
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
        updateDisplay();
    }, 10);
}

function stop() {
    isRunning = false;
    clearInterval(interval);
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const lapBtn = document.getElementById('lapBtn');
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
}

function reset() {
    isRunning = false;
    clearInterval(interval);
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    lapCount = 0;
    updateDisplay();
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const lapBtn = document.getElementById('lapBtn');
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
    const lapsList = document.getElementById('lapsList');
    lapsList.innerHTML = '<li class="empty-laps">No laps yet</li>';
}

function addLap() {
    if (!isRunning) return;
    lapCount++;
    const lapTime = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}`;
    const lapsList = document.getElementById('lapsList');
    
    if (lapsList.querySelector('.empty-laps')) {
        lapsList.innerHTML = '';
    }
    
    const lapItem = document.createElement('li');
    lapItem.className = 'lap-item';
    lapItem.innerHTML = `<span class="lap-number">Lap ${lapCount}</span><span class="lap-time">${lapTime}</span>`;
    lapsList.appendChild(lapItem);
}

document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const lapBtn = document.getElementById('lapBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lapsList = document.getElementById('lapsList');
    
    updateDisplay();
    lapsList.innerHTML = '<li class="empty-laps">No laps yet</li>';
    
    startBtn.addEventListener('click', start);
    stopBtn.addEventListener('click', stop);
    lapBtn.addEventListener('click', addLap);
    resetBtn.addEventListener('click', reset);
});
