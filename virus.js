
/* ==========================================================
   Bubble Virus
   virus.js
========================================================== */

const VIRUS = {

    spreadInterval: 2.5,

    timer: 0,

    waveTimer: 0,

    viruses: [],

    started: false

};

// --------------------------------------------------------

function updateVirus(dt){

    VIRUS.timer += dt;

    VIRUS.waveTimer += dt;

    if(!VIRUS.started){

        for(let i=0;i<3;i++) spawnRandomVirus();

        VIRUS.started = true;

    }

    if(VIRUS.timer >= VIRUS.spreadInterval){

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

// --------------------------------------------------------

function spreadViruses(){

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
