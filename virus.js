
/* ==========================================================
   Bubble Virus
   virus.js
========================================================== */

const VIRUS = {

    spreadInterval: 2.5,

    timer: 0,

    waveTimer: 0,

    viruses: [],

    started: false,

    bossActive: false,

    bossTimer: 0,

    bossProtectCount: 0,

    bossPhase: 0

};

// --------------------------------------------------------

function updateVirus(dt){

    VIRUS.timer += dt;

    VIRUS.waveTimer += dt;

    if(VIRUS.bossActive){
        VIRUS.bossTimer += dt;

        if(VIRUS.bossTimer > 1.2){
            VIRUS.bossTimer = 0;
            updateBossPattern();
        }
    }

    if(!VIRUS.started){

        for(let i=0;i<3;i++) spawnRandomVirus();

        VIRUS.started = true;

    }

    if(!VIRUS.bossActive && VIRUS.timer >= VIRUS.spreadInterval){

        VIRUS.timer = 0;

        spreadViruses();

    }

    GAME.viruses = getVirusCount();

    GAME.dead = getDeadCount();

}

// --------------------------------------------------------

function drawVirus(ctx){

    // Virus se trenutno crta kroz board.js

}

// --------------------------------------------------------

function spawnRandomVirus(){

    const bubble = getRandomNormalBubble();

    if(!bubble) return;

    bubble.state = "virus";

    bubble.scale = 1.25;

}

function setupBossLevelIfNeeded(){
    if(GAME.level===6 || GAME.level===11){
        startBossFight();
    }
}

function startBossFight(){
    VIRUS.bossActive = true;
    VIRUS.bossTimer = 0;
    VIRUS.bossProtectCount = 0;
    VIRUS.bossPhase = 0;

    for(const bubble of gameBoard.bubbles){
        bubble.state = "normal";
        bubble.scale = 1;
        bubble.boss = false;
        bubble.bossVulnerable = false;
        bubble.bossTarget = false;
    }

    const target = gameBoard.bubbles[Math.floor(gameBoard.bubbles.length / 2)];
    if(target){
        target.state = "boss";
        target.scale = 1.35;
        target.boss = true;
        target.bossVulnerable = false;
        target.bossTarget = false;
    }

    for(let i=0;i<4;i++) spawnRandomVirus();

    if(typeof playBossIntro === "function") playBossIntro();
}

function updateBossPattern(){
    if(!VIRUS.bossActive) return;

    const bossBubble = gameBoard.bubbles.find(b => b.state === "boss");
    if(!bossBubble) return;

    VIRUS.bossPhase = (VIRUS.bossPhase + 1) % 3;

    for(const bubble of gameBoard.bubbles){
        if(bubble.state === "normal"){
            bubble.bossTarget = VIRUS.bossPhase === 1 && Math.random() < 0.35;
            if(bubble.bossTarget){
                bubble.scale = 1.08;
            }
        }
    }

    bossBubble.bossVulnerable = VIRUS.bossPhase === 2;
    bossBubble.scale = bossBubble.bossVulnerable ? 1.45 : 1.35;
}

function handleBossProtection(bubble){
    if(!VIRUS.bossActive) return;

    if(bubble.state === "normal"){
        bubble.state = "protected";
        bubble.bossTarget = false;
        bubble.scale = 1.1;
        VIRUS.bossProtectCount++;
        if(VIRUS.bossProtectCount >= 3){
            const bossBubble = gameBoard.bubbles.find(b => b.state === "boss");
            if(bossBubble){
                bossBubble.bossVulnerable = true;
                bossBubble.scale = 1.5;
                if(typeof playBossWarning === "function") playBossWarning();
            }
        }
    }
}

function defeatBoss(bubble){
    if(!VIRUS.bossActive) return;

    if(bubble.state === "boss"){
        bubble.state = "dead";
        bubble.scale = 1;
        VIRUS.bossActive = false;
        GAME.score += 1000;
        GAME.result = "WIN";
        GAME.paused = true;
        if(typeof playBossDefeated === "function") playBossDefeated();
    }
}

// --------------------------------------------------------

function spreadViruses(){
    if(VIRUS.bossActive) return;

    const viruses = getVirusBubbles();

    const targets = [];

    for(const virus of viruses){

        const neighbours =
            gameBoard.getNeighbours(virus);

        for(const n of neighbours){

            if(
                n.state === "normal"
            ){

                targets.push(n);

            }

        }

        virus.state = "dead";

        virus.scale = 1;

    }

    for(const bubble of targets){

        bubble.state = "virus";

        bubble.scale = 1.2;

    }

    if(getVirusCount()===0){

        GAME.wave++;

        // završetak levela nakon 4 wavea
        if(GAME.wave>4){

            GAME.wave=1;

            if(GAME.level<5){

                GAME.result="WIN";
                GAME.paused=true;
                return;

            }else{

                GAME.result="WIN";
                GAME.paused=true;
                return;

            }

        }

        let amount=Math.min(3+GAME.level-1,7);
        GAME.score+=50;

        for(let i=0;i<amount;i++){
            spawnRandomVirus();
        }

        return;
    }

    if(getNormalCount()===0){
        const player=getProtectedCount();
        const virus=getVirusCount()+getDeadCount();

        if(player>=virus){
            if(GAME.level<5){
                GAME.result="WIN";
                GAME.paused=true;
                return;
            }else{
                GAME.result="WIN";
                GAME.paused=true;
            }
        }else{
            GAME.result="LOSE";
            GAME.paused=true;
        }
    }

}

// --------------------------------------------------------

function clearViruses(){

    for(const bubble of gameBoard.bubbles){

        if(bubble.state==="virus"){

            bubble.state="normal";

        }

    }

}

// --------------------------------------------------------

function countVirus(){

    return getVirusCount();

}

// --------------------------------------------------------

function countDead(){

    return getDeadCount();

}
