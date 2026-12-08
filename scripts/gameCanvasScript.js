// Inspiration from web dev course lecture 8.2.6

// the following code allows drawing to take place exclusively on the canvas element inside the game webpage
//code adapted from stackoverflow using the following question & answer...
//question: https://stackoverflow.com/questions/2368784/draw-on-html5-canvas-using-a-mouse
//answer: https://stackoverflow.com/a/59480783 viewed 10/9/23

var gameCanvas = document.getElementById("game-canvas");
gameCanvas.addEventListener("click", penTool); // fires after mouse left btn is released
gameCanvas.addEventListener("mousedown", setLastCoords); // fires before mouse left btn is released
gameCanvas.addEventListener("mousemove", freeForm);


const ctx = gameCanvas.getContext("2d");

function setLastCoords(event) {
    const {x, y} = gameCanvas.getBoundingClientRect();
    lastX = event.clientX - x;
    lastY = event.clientY - y;
}

function freeForm(event) {
    if (event.buttons !== 1) return; // left button is not pushed yet
    penTool(event);
}

function penTool(event) {
    const {x, y} = gameCanvas.getBoundingClientRect();
    const newX = event.clientX - x;
    const newY = event.clientY - y;

    ctx.beginPath();
    ctx.lineWidth = 5;
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(newX, newY);
    ctx.strokeStyle = 'white';
    ctx.stroke();
    ctx.closePath();

    lastX = newX;
    lastY = newY;
}

let lastX = 0;
let lastY = 0;  

//added button to clear drawing and start again
function clearCanvas(){
    ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
}

//* REFACTORED CODE FOR TOUCH EVENTS ON PHONE SCREEN *//
//JT addition... below I have modified the code for phone size screen so that it only responds to touch events


const gameCanvasPhone = document.getElementById("game-canvas-phone");
gameCanvasPhone.addEventListener("touchend", penTool2);
gameCanvasPhone.addEventListener("touchstart", setLastCoords2);
gameCanvasPhone.addEventListener("touchmove", freeForm2);

const ctx2 = gameCanvasPhone.getContext("2d");

function setLastCoords2(event) {
    const { x, y } = gameCanvasPhone.getBoundingClientRect();
    lastX2 = event.touches[0].clientX - x;
    lastY2 = event.touches[0].clientY - y;
}

function freeForm2(event) {
    // Check for a single touch point otherwise drawing won't work
    if (event.touches.length !== 1) return;
    // Prevent default touch behavior (e.g., scrolling)
    event.preventDefault();

    penTool2(event.touches[0]);
}

function penTool2(touch) {
    const { x, y } = gameCanvasPhone.getBoundingClientRect();
    const newX = touch.clientX - x;
    const newY = touch.clientY - y;

    ctx2.beginPath();
    ctx2.lineWidth = 5;
    ctx2.moveTo(lastX2, lastY2);
    ctx2.lineTo(newX, newY);
    ctx2.strokeStyle = 'white';
    ctx2.stroke();
    ctx2.closePath();

    lastX2 = newX;
    lastY2 = newY;
}

let lastX2 = 0;
let lastY2 = 0;

// function to deal with button to clear drawing and start again when phone size screen
function clearCanvas2() {
    ctx2.clearRect(0, 0, gameCanvasPhone.width, gameCanvasPhone.height);
}

// plays a sound when user clicks 'submit' button - usually it will sound like something is being erased, or maybe sent somewhere, but sometimes it will say 'oo that's a wonderful idea'
function submitQnBtnSound() {
    var wonderfulSound;
    var eraseSound;

    eraseSound = document.getElementById("sound-erase");
    eraseSound.volume = 0.4;
    wonderfulSound = document.getElementById("sound-wonderful");
    wonderfulSound.volume = 0.4;
    
    let luckyDip = Math.floor(Math.random()*10);
    console.log(luckyDip);

    if(luckyDip <= 2 ){
        wonderfulSound.play();
    }
    else {
        eraseSound.play();
    }
}