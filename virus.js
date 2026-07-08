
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

    bossSpreadTimer: 0,

    bossToxicTimer: 0,

    bossTargets: [],

    bossMoveTimer: 0,

    bossMoveInterval: 2.20,

    bossCureCount: 0

};

// --------------------------------------------------------

function updateVirus(dt){

    VIRUS.timer += dt;

    VIRUS.waveTimer += dt;


    if(!VIRUS.started && !GAME.bossStage){

        for(let i=0;i<3;i++) spawnRandomVirus();

        VIRUS.started = true;

    }

    if(VIRUS.bossActive){
        const slowFactor = GAME.bossInfection <= 20 ? 0.35 : 1;
        const bossDt = dt * slowFactor;

        VIRUS.bossSpreadTimer += bossDt;
        VIRUS.bossToxicTimer += bossDt;
        VIRUS.bossMoveTimer += bossDt;

        if(VIRUS.bossMoveTimer >= VIRUS.bossMoveInterval){
            VIRUS.bossMoveTimer = 0;
            moveBossToRandomLocation();
        }

        if(VIRUS.bossSpreadTimer >= 2){
            VIRUS.bossSpreadTimer = 0;
            spreadBossInfection();
        }

        if(VIRUS.bossToxicTimer >= 15){
            VIRUS.bossToxicTimer = 0;
            triggerToxicWave();
        }

    }else if(VIRUS.timer >= VIRUS.spreadInterval){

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

    if(GAME.bossStage) return;

    const bubble = getRandomNormalBubble();

    if(!bubble) return;

    bubble.state = "virus";

    bubble.scale = 1.25;

}

function setupBossLevelIfNeeded(){
    if(GAME.bossStage){
        startBossFight();
    }
}

function startBossFight(){
    VIRUS.bossActive = true;
    VIRUS.bossSpreadTimer = 0;
    VIRUS.bossToxicTimer = 0;
    VIRUS.bossMoveTimer = 0;
    VIRUS.bossTargets = [];
    VIRUS.bossCureCount = 0;
    GAME.bossInfection = 100;

    for(const bubble of gameBoard.bubbles){
        bubble.state = "normal";
        bubble.scale = 1;
        bubble.boss = false;
        bubble.bossVulnerable = false;
        bubble.bossTarget = false;
        bubble.cured = false;
        bubble.infected = false;
    }

    const target = getRandomNormalBubble();
    if(target){
        target.state = "boss";
        target.scale = 1.7;
        target.bossScale = 1.7;
        target.boss = true;
        target.bossVulnerable = false;
        target.bossTarget = false;
        target.cured = false;
    }

    refreshBossTargets();

    if(typeof playBossIntro === "function") playBossIntro();
}

function getBossBubble(){
    return gameBoard.bubbles.find(b => b.state === "boss");
}

function refreshBossTargets(){
    const bossBubble = getBossBubble();
    if(!bossBubble) return;

    const neighbours = gameBoard.getNeighbours(bossBubble);
    const targets = neighbours.filter(b => b && (b.state === "normal" || b.state === "protected"));

    for(const bubble of gameBoard.bubbles){
        bubble.bossTarget = false;
    }

    for(const bubble of targets){
        bubble.bossTarget = true;
        bubble.scale = 1.08;
    }

    VIRUS.bossTargets = targets;
    GAME.bossMessage = targets.length > 0 ? `Protect the ring: ${0}/${targets.length}` : "Protect the boss ring";
}

function moveBossToRandomLocation(){
    if(!VIRUS.bossActive) return;

    const currentBoss = getBossBubble();
    if(!currentBoss) return;

    currentBoss.state = "normal";
    currentBoss.scale = 1;
    currentBoss.bossTarget = false;

    const nextBoss = getRandomNormalBubble();
    if(!nextBoss) return;

    nextBoss.state = "boss";
    nextBoss.scale = 1.7;
    nextBoss.bossScale = 1.7;
    nextBoss.boss = true;
    nextBoss.bossTarget = false;
    nextBoss.cured = false;

    refreshBossTargets();
    if(typeof popEffect === "function") popEffect(nextBoss.x, nextBoss.y, "#ff8b8b");
}

function checkBossHealing(){
    if(!VIRUS.bossActive || !VIRUS.bossTargets.length) return;

    const protectedNow = VIRUS.bossTargets.filter(b => b.state === "protected").length;
    GAME.bossMessage = `Protect the ring: ${protectedNow}/${VIRUS.bossTargets.length}`;

    if(protectedNow >= VIRUS.bossTargets.length){
        applyBossHeal();
    }
}

function applyBossHeal(){
    if(!VIRUS.bossActive) return;

    GAME.bossInfection = Math.max(0, GAME.bossInfection - 20);
    VIRUS.bossCureCount++;

    for(const bubble of VIRUS.bossTargets){
        bubble.state = "normal";
        bubble.bossTarget = false;
        bubble.scale = 1;
    }

    VIRUS.bossTargets = [];

    if(typeof popEffect === "function"){
        const bossBubble = getBossBubble();
        if(bossBubble){
            popEffect(bossBubble.x, bossBubble.y, "#7dff7d", 24);
            popEffect(bossBubble.x + 8, bossBubble.y - 10, "#ffffff", 16);
        }
    }

    if(typeof flashScreen === "function"){
        flashScreen("#9dffb2");
    }

    if(typeof shakeScreen === "function"){
        shakeScreen(0.6);
    }

    if(typeof playBossWarning === "function"){
        playBossWarning();
    }

    GAME.bossMessage = "Ring cleared! The boss is healing";

    if(GAME.bossInfection <= 0){
        completeBossCure();
    }else{
        refreshBossTargets();
        if(typeof playBossWarning === "function") playBossWarning();
    }
}

function spreadBossInfection(){
    if(!VIRUS.bossActive) return;

    const bossBubble = getBossBubble();
    if(!bossBubble) return;

    let amount = 1;

    if(GAME.bossInfection < 70) amount = 2;
    if(GAME.bossInfection < 40) amount = 3;

    const neighbours = gameBoard.getNeighbours(bossBubble);
    const candidates = neighbours.filter(b => b && (b.state === "normal" || b.state === "protected"));

    for(let i=0;i<amount && candidates.length;i++){
        const pick = candidates.splice(Math.floor(Math.random() * candidates.length), 1)[0];
        if(!pick) continue;
        pick.state = "protected";
        pick.scale = 1.1;
        pick.bossTarget = false;
    }

    if(GAME.bossInfection < 40){
        shakeScreen(.45);
    }
}

function triggerToxicWave(){
    if(!VIRUS.bossActive) return;

    const protectedBubbles = gameBoard.bubbles.filter(b => b.state === "protected");

    for(let i=0;i<10 && protectedBubbles.length;i++){
        const index = Math.floor(Math.random() * protectedBubbles.length);
        const bubble = protectedBubbles.splice(index, 1)[0];
        bubble.state = "normal";
        bubble.bossTarget = false;
        bubble.scale = 1;
    }

    if(typeof flashScreen === "function") flashScreen("#66ff88");
    if(typeof shakeScreen === "function") shakeScreen(0.8);
    if(typeof playBossWarning === "function") playBossWarning();
}

function resetBossTargets(){
    refreshBossTargets();
}

function completeBossCure(){
    if(!VIRUS.bossActive) return;

    VIRUS.bossActive = false;
    GAME.bossStage = false;
    GAME.result = "WIN";
    GAME.paused = true;
    GAME.bossInfection = 0;

    for(const bubble of gameBoard.bubbles){
        if(bubble.state === "virus"){
            bubble.state = "normal";
            bubble.infected = false;
            bubble.scale = 1;
        }
        bubble.bossTarget = false;
        bubble.cured = true;
    }

    const bossBubble = getBossBubble();
    if(bossBubble){
        bossBubble.state = "normal";
        bossBubble.scale = 1;
        bossBubble.cured = true;
    }

    if(typeof popEffect === "function"){
        popEffect(canvas.width * .5, canvas.height * .2, "#ffffff", 40);
        popEffect(canvas.width * .5, canvas.height * .2, "#7dff7d", 30);
    }

    if(typeof shakeScreen === "function") shakeScreen(1.2);
    if(typeof playBossDefeated === "function") playBossDefeated();
    EFFECTS.slowMotion = 0.25;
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

        if(GAME.wave>4){

            GAME.wave=1;

            if(GAME.level===5 || GAME.level===10){
                startBossStage();
                return;
            }

            GAME.result="WIN";
            GAME.paused=true;
            return;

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
            if(GAME.level===5 || GAME.level===10){
                startBossStage();
                return;
            }
            GAME.result="WIN";
            GAME.paused=true;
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
