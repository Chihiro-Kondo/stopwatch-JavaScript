const stopwatch = document.getElementById('stopwatch');
const start = document.getElementById('start');
const stop = document.getElementById('stop');
const reset = document.getElementById('reset');

let timerId;
let elapsedMs = 0;

start.addEventListener('click', () => {
     let startMs = Date.now(); //開始時間ミリ秒
     startMs -= elapsedMs;
     
     timerId = setInterval(() => {
        const nowMs = Date.now();
        elapsedMs = nowMs - startMs;

        const  ms = Math.floor((elapsedMs % 1000) / 100);
        const sec = Math.floor(elapsedMs / 1000) % 60;
        const min = Math.floor(elapsedMs / 1000 / 60) % 60;
        const hour = Math.floor(elapsedMs / 1000 / 60 / 60);
        
        start.disabled = true;
        stop.disabled =false;
        reset.disabled = false;

        stopwatch.textContent = hour + ':' + min + ':' + sec + ':'+ ms;
        ;
     },10);
});


stop.addEventListener('click', () => {
   clearInterval(timerId);
   start.disabled = false;
   stop.disabled = true;
   reset.disabled = false;
})

reset.addEventListener('click', () => {
   clearInterval(timerId);
   start.disabled = false;
   stop.disabled = false;
   elapsedMs = 0;
   stopwatch.textContent = '0:0:0:0';
});

    