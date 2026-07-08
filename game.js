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

    const timeScale =
        typeof EFFECTS !== "undefined"
            ? (EFFECTS.slowMotion || 1)
            : 1;

    const frameDt = deltaTime * timeScale;

    update(frameDt);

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
    transition:false,
    bossStage:false,
    bossInfection:100,
    bossHits:0,
    bossHitsNeeded:5,
    bossMessage:""

};

function startBossStage(){
    GAME.bossStage = true;
    GAME.bossInfection = 100;
    GAME.bossHits = 0;
    GAME.bossHitsNeeded = 5;
    GAME.paused = false;
    GAME.result = "";
    GAME.wave = 1;
    GAME.bossMessage = "Surround the boss with protected bubbles";

    if(typeof clearEffects === "function") clearEffects();
    if(typeof createBoard === "function") createBoard(gameWidth, gameHeight);
    if(typeof clearViruses === "function") clearViruses();
    if(typeof refillEnergy === "function") refillEnergy();

    if(typeof VIRUS !== "undefined"){
        VIRUS.started = true;
        VIRUS.timer = 0;
        VIRUS.bossActive = false;
        VIRUS.bossSpreadTimer = 0;
        VIRUS.bossToxicTimer = 0;
        VIRUS.bossTargets = [];
        VIRUS.spreadInterval = 2.5;
    }

    if(typeof setupBossLevelIfNeeded === "function") setupBossLevelIfNeeded();
}

// --------------------------------------------------
// Start
// --------------------------------------------------

window.addEventListener("load", () => {

    initGame();

    requestAnimationFrame(gameLoop);

});

window.addEventListener("keydown", (e) => {
    if (e.key === "b" || e.key === "B") {
        GAME.level = 5;
        GAME.bossStage = true;
        GAME.bossHits = 0;
        GAME.paused = false;
        GAME.result = "";
        GAME.wave = 1;
        if (typeof startBossStage === "function") {
            startBossStage();
        }
    }
});

canvas.addEventListener("pointerdown",()=>{
 if(!GAME.paused) return;
 if(GAME.result==="WIN" && GAME.level<12){
    GAME.level++;
    GAME.bossStage=false;
    GAME.bossHits=0;
    VIRUS.spreadInterval=Math.max(1.2,2.5-(GAME.level-1)*0.2);
    GAME.score+=500;
    GAME.wave=1;
    GAME.paused=false;
    GAME.result="";
    if(typeof createBoard==="function") createBoard(gameWidth,gameHeight);
    if(typeof clearViruses==="function") clearViruses();
    if(typeof refillEnergy==="function") refillEnergy();
    if(typeof VIRUS!="undefined"){VIRUS.started=false;VIRUS.timer=0;VIRUS.bossActive=false;VIRUS.bossTimer=0;VIRUS.bossProtectCount=0;VIRUS.bossPhase=0;}
 }else{
    location.reload();
 }
});
