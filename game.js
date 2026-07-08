/* ===========================================================
   Bubble Virus
   game.js
=========================================================== */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameWidth = 0;
let gameHeight = 0;

let lastTime = 0;
let deltaTime = 0;
let elapsedTime = 0;

let gameRunning = true;

// --------------------------------------------------
// Resize
// --------------------------------------------------

function resizeGame() {

    gameWidth = window.innerWidth;
    gameHeight = window.innerHeight;

    canvas.width = gameWidth;
    canvas.height = gameHeight;

    if (typeof createBoard === "function") {
        createBoard(gameWidth, gameHeight);
    }

}

window.addEventListener("resize", resizeGame);

// --------------------------------------------------
// Init
// --------------------------------------------------

function initGame() {

    resizeGame();

}

// --------------------------------------------------
// Update
// --------------------------------------------------

function update(dt) {

    if (!gameRunning) return;

    if (typeof updateBoard === "function") {
        updateBoard(dt);
    }

    if (typeof updatePlayer === "function") {
        updatePlayer(dt);
    }

    if (typeof updateVirus === "function") {
        updateVirus(dt);
    }

    if (typeof updateMama === "function") {
        updateMama(dt);
    }

    if (typeof updateEffects === "function") {
        updateEffects(dt);
    }

    if (typeof updateUI === "function") {
        updateUI(dt);
    }

}

// --------------------------------------------------
// Draw
// --------------------------------------------------

function draw() {

    ctx.clearRect(
        0,
        0,
        gameWidth,
        gameHeight
    );

    if (typeof drawBoard === "function") {
        drawBoard(ctx);
    }

    if (typeof drawVirus === "function") {
        drawVirus(ctx);
    }

    if (typeof drawEffects === "function") {
        drawEffects(ctx);
    }

    if (typeof drawUI === "function") {
        drawUI(ctx);
    }

}

// --------------------------------------------------
// Main Loop
// --------------------------------------------------

function gameLoop(timestamp) {

    if (!lastTime)
        lastTime = timestamp;

    deltaTime =
        (timestamp - lastTime) / 1000;

    lastTime = timestamp;

    elapsedTime += deltaTime;

    update(deltaTime);

    draw();

    requestAnimationFrame(gameLoop);

}

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function random(min, max) {

    return Math.random() * (max - min) + min;

}

function clamp(value, min, max) {

    return Math.max(
        min,
        Math.min(max, value)
    );

}

function distance(x1, y1, x2, y2) {

    const dx = x2 - x1;
    const dy = y2 - y1;

    return Math.sqrt(dx * dx + dy * dy);

}

// --------------------------------------------------
// Global Game State
// --------------------------------------------------

const GAME = {

    wave: 1,

    lives: 3,

    energy: 100,

    score: 0,

    viruses: 0,

    protected: 0,

    dead: 0,

    brushRadius: 36,

    shieldDuration: 10,

    paused: false,

    result: "",

    level:1,
    transition:false

};

// --------------------------------------------------
// Start
// --------------------------------------------------

window.addEventListener("load", () => {

    initGame();

    requestAnimationFrame(gameLoop);

});


canvas.addEventListener("pointerdown",()=>{
 if(!GAME.paused) return;
 if(GAME.result==="WIN" && GAME.level<12){
    GAME.level++;
    if(GAME.level===6 || GAME.level===11){
        VIRUS.spreadInterval=999;
    }else{
        VIRUS.spreadInterval=Math.max(1.5,2.5-(GAME.level-1)*0.2);
    }
    GAME.score+=500;
    GAME.wave=1;
    GAME.paused=false;
    GAME.result="";
    if(typeof createBoard==="function") createBoard(gameWidth,gameHeight);
    if(typeof clearViruses==="function") clearViruses();
    if(typeof refillEnergy==="function") refillEnergy();
    if(typeof VIRUS!="undefined"){VIRUS.started=false;VIRUS.timer=0;VIRUS.bossActive=false;VIRUS.bossTimer=0;VIRUS.bossProtectCount=0;}
 }else{
    location.reload();
 }
});
