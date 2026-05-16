var numbers = [0,1,2,3,4,5,6];
var stopped = true;

function change() {
    var random = Math.floor(Math.random() * 6);
    number.innerHTML = numbers[random];
}

function stopstart() {
    if (stopped)
    {
        stopped = false;
        t = setInterval(change, 100)
    }
    else
    {
        clearInterval(t)
        stopped = true;
    }
}

window.onload = function() {
    number = document.getElementById("number");
    stopstart();
}