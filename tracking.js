// tracking.js
function updateSpeed(){

    document.getElementById("speed1").innerHTML =
    Math.floor(Math.random()*40)+40;

    document.getElementById("speed2").innerHTML =
    Math.floor(Math.random()*40)+40;

    document.getElementById("speed3").innerHTML =
    Math.floor(Math.random()*40)+40;
}

setInterval(updateSpeed,3000);