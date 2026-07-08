
/* ==========================================================
   Bubble Virus
   ui.js
========================================================== */

const UI = {

    padding: 20,

    barWidth: 220,

    barHeight: 18,

    flash: 0

};

// ----------------------------------------------------

function updateUI(dt){

    if(UI.flash>0){

        UI.flash-=dt;

        if(UI.flash<0)
            UI.flash=0;

    }

}

// ----------------------------------------------------

function drawUI(ctx){

    const portrait = canvas.height > canvas.width;

    drawTopBar(ctx, portrait);

    if(!portrait){
        drawEnergy(ctx);
    }

    drawBottomInfo(ctx, portrait);
    if(GAME.paused) showGameOver(ctx);

}

// ----------------------------------------------------

function drawTopBar(ctx, portrait){

    ctx.save();

    const barHeight = portrait ? 34 : 70;
    const scale=Math.min(canvas.width,canvas.height)/900;

    ctx.fillStyle="rgba(0,0,0,.30)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        barHeight
    );

    ctx.fillStyle="#ffffff";
    ctx.font=`bold ${Math.max(12,18*scale)}px Arial`;

    ctx.textBaseline="middle";

    let hearts="";

    for(let i=0;i<GAME.lives;i++){

        hearts+="❤ ";

    }

    ctx.textAlign="left";
    ctx.fillText(
        hearts,
        12*scale,
        barHeight/2
    );

    ctx.textAlign="center";
    ctx.fillText(
        "L"+GAME.level+" • W"+GAME.wave,
        canvas.width/2,
        barHeight/2
    );

    ctx.textAlign="right";
    ctx.fillText(
        "☣ "+GAME.viruses,
        canvas.width-12*scale,
        barHeight/2
    );

    if(portrait){
        const energyX = 12*scale;
        const energyY = barHeight - 8;
        const energyWidth = Math.max(78, canvas.width * 0.24);
        const energyHeight = 3;
        const percent = GAME.energy/100;

        ctx.fillStyle="rgba(255,255,255,.18)";
        ctx.fillRect(energyX, energyY, energyWidth, energyHeight);

        ctx.fillStyle="#2cff6d";
        ctx.fillRect(energyX, energyY, energyWidth * percent, energyHeight);
    }

    ctx.restore();

}

// ----------------------------------------------------

function drawEnergy(ctx){

    const x=20;

    const y=90;

    ctx.save();

    ctx.font="18px Arial";

    ctx.fillStyle="#ffffff";

    ctx.fillText(
        "ENERGIJA",
        x,
        y-12
    );

    ctx.fillStyle="#222";

    ctx.fillRect(

        x,

        y,

        UI.barWidth,

        UI.barHeight

    );

    const percent=

        GAME.energy/100;

    ctx.fillStyle="#2cff6d";

    ctx.fillRect(

        x,

        y,

        UI.barWidth*percent,

        UI.barHeight

    );

    ctx.strokeStyle="#ffffff";

    ctx.lineWidth=2;

    ctx.strokeRect(

        x,

        y,

        UI.barWidth,

        UI.barHeight

    );

    ctx.fillStyle="#ffffff";

    ctx.font="16px Arial";

    ctx.textAlign="center";

    ctx.fillText(

        GAME.energy+"%",

        x+UI.barWidth/2,

        y+13

    );

    ctx.restore();

}

// ----------------------------------------------------

function drawBottomInfo(ctx, portrait){

    ctx.save();

    const barHeight = portrait ? 26 : 70;
    const y = canvas.height - barHeight;

    ctx.fillStyle="rgba(0,0,0,.35)";

    ctx.fillRect(

        0,

        y,

        canvas.width,

        barHeight

    );

    ctx.fillStyle="#ffffff";

    ctx.font= portrait ? "13px Arial" : "20px Arial";

    ctx.textBaseline="middle";

    ctx.textAlign="left";

    ctx.fillText(

        "🛡 "+GAME.protected,

        12,

        y + barHeight/2

    );

    ctx.textAlign="center";

    ctx.fillText(

        "🦠 "+GAME.dead,

        canvas.width/2,

        y + barHeight/2

    );

    ctx.textAlign="right";

    ctx.fillText(

        "Score "+GAME.score,

        canvas.width-12,

        y + barHeight/2

    );

    ctx.restore();

}

// ----------------------------------------------------

function showWaveFlash(){

    UI.flash=1;

}

// ----------------------------------------------------


function showGameOver(ctx){

    const scale=Math.min(canvas.width,canvas.height)/900;

    ctx.save();
    ctx.fillStyle="rgba(0,0,0,.80)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    const win=GAME.result==="WIN";

    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.fillStyle="#fff";

    ctx.font=`bold ${56*scale}px Arial`;
    ctx.fillText(win?"LEVEL ZAVRŠEN!":"GAME OVER",canvas.width/2,canvas.height/2-90*scale);

    ctx.font=`${26*scale}px Arial`;

    if(win && GAME.level<5){
        ctx.fillText(`Jesi li spreman za LEVEL ${GAME.level+1}?`,canvas.width/2,canvas.height/2-20*scale);
        ctx.fillText("Klikni bilo gdje za nastavak",canvas.width/2,canvas.height/2+25*scale);
    }else if(win){
        ctx.fillText("Čestitamo! Završio si igru!",canvas.width/2,canvas.height/2);
    }else{
        ctx.fillText("Virus je pobijedio!",canvas.width/2,canvas.height/2);
        ctx.fillText("Klikni za novu igru",canvas.width/2,canvas.height/2+40*scale);
    }

    ctx.restore();
}
