const circle = document.getElementById("circle");

circle.addEventListener("mouseover", function (){
    circle.style.fill = "green";
    circle.style.stroke = "aqua";
    circle.style.strokeWidth = "4px";
})


circle.addEventListener("mouseout", function (){
    circle.style.fill = "yellow";
    circle.style.stroke = "orange";
    circle.style.strokeWidth = "2px";
})

circle.addEventListener("mousedown", function (){
    circle.style.fill = "crimson";
    circle.style.stroke = "red";
    circle.style.strokeWidth = "2px";
})

circle.addEventListener("mouseup", function (){
    alert("abdalaa");
})



console.log("++++++++++++++")

const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

const sad = new Image();
const smile = new Image();
sad.src = "sad.png";
smile.src = "smiley.png";


sad.onload = function(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(sad, 55, 55, 140, 160);
}

canvas.addEventListener("mousedown", function () {

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(smile, 40, 60, 170, 160);
});

canvas.addEventListener("mouseup", function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(sad, 55, 55, 140, 160);
});

console.log("++++++++++++++")

const mycanvas = document.querySelector("#myCanvas");
const myctx = mycanvas.getContext('2d');

myctx.beginPath();
myctx.arc(200, 100, 50, 0, 2 * Math.PI);
myctx.fillStyle = "rgba(0, 128, 255, 0.3)";
myctx.fill();
myctx.closePath();
myctx.strokeStyle = "blue";
myctx.stroke();

const gradient = myctx.createLinearGradient(100, 0, 400, 0);

    gradient.addColorStop(0, 'red');
    gradient.addColorStop(0.5, 'green');
    gradient.addColorStop(1, 'purple');

myctx.font = "bold 30px Arial";
myctx.fillStyle = gradient;
myctx.textAlign = "center";
myctx.fillText("Abd K", 200, 108);

console.log("++++++++++++++")

const myCanvas = document.querySelector("#myCanvasss");
const ctxx = myCanvas.getContext('2d');

function resizeCanvas() {
    myCanvas.width = window.innerWidth;
    myCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

myCanvas.addEventListener("contextmenu", function(e) {
    e.preventDefault();
});

let painting = false;
let erasing = false;

myCanvas.addEventListener("mousedown", function(e) {
    painting = true;
    erasing = (e.button === 2);
    draw(e);
});

myCanvas.addEventListener("mouseup", function() {
    painting = false;
    ctxx.beginPath(); 
});

myCanvas.addEventListener("mousemove", function(e) {
    if (!painting) return;

    const x = e.clientX;
    const y = e.clientY;

    if (erasing) {
        ctxx.clearRect(x - 5, y - 5, 10, 10);
    } else {
    ctxx.lineWidth = 5;
    ctxx.lineCap = "round";
    ctxx.strokeStyle = "green";
    ctxx.lineTo(x, y);
    ctxx.stroke();
    ctxx.beginPath();
    ctxx.moveTo(x, y);
    }
});


console.log("++++++++++++++")

const x = document.getElementById("demo");
function getLocation() {
    if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
    } else { 
    x.innerHTML = "Geolocation is not supported by this browser.";
    }
}

function success(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    x.innerHTML = "Latitude: " + latitude + "<br>Longitude: " + longitude;
    const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
    window.open(mapUrl, "_blank");
}

function error() {
    alert("Sorry, no position available.");
}




console.log("+++++++++111111111111111+++++")
const myCanvaas = document.getElementById("myCanvaas");
const ctxa = myCanvaas.getContext("2d");

ctxa.beginPath();
ctxa.arc(200, 100, 50, 0, 2 * Math.PI);
ctxa.fillStyle = "rgba(0, 128, 255, 0.3)";
ctxa.fill();                                   
ctxa.closePath();                     
ctxa.strokeStyle = "blue";
ctxa.lineWidth = 3;
ctxa.stroke();  

const gradient2 = ctxa.createLinearGradient(100, 0, 400, 0);
gradient2.addColorStop(0, 'yellow');
gradient2.addColorStop(0.5, 'coral');
gradient2.addColorStop(1, 'dimgray');

ctxa.font = "bold 30px Arial";
ctxa.fillStyle = gradient2;
ctxa.textAlign = "center";
ctxa.fillText("Abd K", 200, 108);