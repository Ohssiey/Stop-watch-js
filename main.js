// Variables for buttons

const startStopBtn = document.querySelector('#start-stop-btn');
const resetBtn = document.querySelector('#reset-btn');

// Variables for time values

let seconds = 0;
let minutes = 0;
let hours = 0;

// Variables for leading zero

let leadingSeconds = 0;
let leadingMinutes = 0;
let leadingHours = 0;

// Variables for set interval and timer status

let timerInterval = null;
let timerStatus = "stopped";

// Stop Watch Function

function stopWatch () {

    seconds++

    if (seconds / 60 === 1) {
        seconds = 0;
        minutes++;

        if(minutes / 60 === 1) {
            minutes = 0;
            hours++;
        }
    }

    if (seconds < 10 ) {
        leadingSeconds = "0" + seconds;
    } else {
        leadingSeconds = seconds
    }

    if (minutes < 10 ) {
        leadingMinutes = "0" + minutes;
    } else {
        leadingMinutes = minutes
    }

    if (hours < 10 ) {
        leadingHours = "0" + hours;
    } else {
        leadingHours = hours
    }

    let displayTimer = document.getElementById('timer').innerText = leadingHours + ":" + leadingMinutes + ":" + leadingSeconds;
}

// To make all these work on the browser
// below takes a function and timing(in milisecond/second)
// window.setInterval(stopWatch, 1000)



// Button functionality

startStopBtn.addEventListener('click', function() {

    if(timerStatus === 'stopped') {
        timerInterval = window.setInterval(stopWatch, 1000);
        document.getElementById('start-stop-btn').innerText = 'stop';
        startStopBtn.style.color = 'red';
        startStopBtn.style.borderColor = 'red';
        timerStatus = 'started';
    } else {
        window.clearInterval(timerInterval);
        document.getElementById('start-stop-btn').innerText = 'start';
        startStopBtn.style.color = 'green';
        startStopBtn.style.borderColor = 'green';
        timerStatus = 'stopped';
    }
        
})

resetBtn.addEventListener('click', function() {

    window.clearInterval(timerInterval);
    seconds = 0;
    minutes = 0;
    hours = 0;

    document.getElementById('timer').innerHTML = '00:00:00';
});