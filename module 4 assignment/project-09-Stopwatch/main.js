let seconds = 0;
let timer;


const time = document.getElementById("time");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");


// Start
startBtn.addEventListener("click", function(){

    if(!timer){

        timer = setInterval(function(){

            seconds++;

            time.innerText = seconds;

        },1000);

    }

});


// Stop
stopBtn.addEventListener("click", function(){

    clearInterval(timer);

    timer = null;

});


// Reset
resetBtn.addEventListener("click", function(){

    clearInterval(timer);

    timer = null;

    seconds = 0;

    time.innerText = seconds;

});
