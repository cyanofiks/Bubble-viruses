/* ==========================================================
   Bubble Virus
   board.js
========================================================== */

class Bubble {

    constructor(row, col, x, y, radius) {

        this.row = row;
        this.col = col;

        this.x = x;
        this.y = y;

        this.radius = radius;

        this.state = "normal";

        // normal
        // protected
        // virus
        // dead

        this.timer = 0;

        this.floatOffset = Math.random() * Math.PI * 2;

        this.scale = 1;

        this.highlight = 0;

        this.infected = false;

        this.protectedUntil = 0;

        this.boss = false;

        this.bossVulnerable = false;

        this.bossTarget = false;

        this.bossScale = 1.7;

        this.cured = false;

    }

    update(dt, time) {

        this.timer += dt;

        if(this.state === "boss"){

            const breath = 0.95 + Math.sin(this.timer * 1.2 + this.floatOffset) * 0.05;
            const targetScale = (this.bossScale || 1.7) * breath;
            this.scale += (targetScale - this.scale) * 0.12;

        }else{

            this.scale += (1 - this.scale) * 0.15;

        }

        this.highlight += dt;

    }

    draw(ctx, time) {

     this.renderY =
    this.y +
    Math.sin(
        time * 2 +
        this.floatOffset
    ) * 2;

const yy = this.renderY;

        let color1 = "#ffffff";
        let color2 = "#dff5ff";
        let color3 = "#74c9ff";

        if (this.state === "protected") {

            color1 = "#fffde7";
            color2 = "#fff176";
            color3 = "#fbc02d";

        }

        if (this.state === "virus") {

            color1 = "#d7ffd7";
            color2 = "#77ff77";
            color3 = "#00aa22";

        }

        if (this.state === "dead") {

            color1 = "#ffb8b8";
            color2 = "#ff5555";
            color3 = "#7b0000";

        }

        // shadow

        ctx.beginPath();

        ctx.fillStyle = "rgba(0,0,0,.18)";

        ctx.arc(

            this.x + 2,

            yy + 4,

            this.radius,

            0,

            Math.PI * 2

        );

        ctx.fill();

        // bubble

        const g = ctx.createRadialGradient(

            this.x - this.radius * .35,

            yy - this.radius * .45,

            this.radius * .15,

            this.x,

            yy,

            this.radius

        );

        g.addColorStop(0, color1);
        g.addColorStop(.45, color2);
        g.addColorStop(1, color3);

        ctx.beginPath();

        ctx.fillStyle = g;

        ctx.arc(

            this.x,

            yy,

            this.radius * this.scale,

            0,

            Math.PI * 2

        );

        ctx.fill();

        // reflection

        ctx.beginPath();

        ctx.fillStyle = "rgba(255,255,255,.75)";

        ctx.arc(

            this.x - this.radius * .35,

            yy - this.radius * .35,

            this.radius * .22,

            0,

            Math.PI * 2

        );

        ctx.fill();

        if (this.state === "boss") {

            const glow = GAME.bossInfection < 40 ? "#ff4b4b" : GAME.bossInfection < 70 ? "#ff8a00" : "#11ff7b";
            const pulse = 1 + Math.sin(this.timer * 2.2 + this.floatOffset) * 0.04;

            ctx.beginPath();
            ctx.arc(
                this.x,
                yy,
                this.radius * (this.scale + .18) * pulse,
                0,
                Math.PI * 2
            );
            ctx.strokeStyle = `rgba(255,255,255,.35)`;
            ctx.lineWidth = 2;
            ctx.stroke();

            const g2 = ctx.createRadialGradient(
                this.x - this.radius * .2,
                yy - this.radius * .2,
                this.radius * .15,
                this.x,
                yy,
                this.radius * 1.6
            );
            g2.addColorStop(0, "rgba(255,255,255,.25)");
            g2.addColorStop(1, "rgba(0,0,0,0)");

            ctx.beginPath();
            ctx.fillStyle = g2;
            ctx.arc(this.x, yy, this.radius * 1.6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = this.cured ? "#ffffff" : "#800000";
            ctx.font = `${this.radius * .9}px Arial`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("☠", this.x, yy + 1);

            ctx.beginPath();
            ctx.arc(this.x, yy, this.radius * 1.05 * pulse, 0, Math.PI * 2);
            ctx.strokeStyle = glow;
            ctx.lineWidth = 2;
            ctx.stroke();

        }

        if (this.bossTarget && this.state === "normal") {

            ctx.beginPath();
            ctx.arc(this.x, yy, this.radius * 1.1, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(255, 230, 80, 0.95)";
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = "rgba(255, 230, 80, 0.9)";
            ctx.font = `${Math.max(10, this.radius * 0.45)}px Arial`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("✚", this.x, yy + 1);

        }

        if (this.state === "virus") {

            ctx.fillStyle = "#003300";

            ctx.font = `${this.radius}px Arial`;

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText(
                "☣",
                this.x,
                yy + 1
            );

        }

        if (this.state === "protected") {

            ctx.fillStyle = "#b00000";

            ctx.font = `${this.radius}px Arial`;

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText(
                "🛡",
                this.x,
                yy + 1
            );

        }

        if (this.state === "dead") {

            ctx.fillStyle = "#ffffff";

            ctx.font = `${this.radius}px Arial`;

            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText(
                "✖",
                this.x,
                yy
            );

        }

    }

}

class Board {

    constructor() {

        this.bubbles = [];

        this.rows = 0;

        this.cols = 0;

        this.cell = 0;

        this.time = 0;

    }

    create(width, height) {

    this.bubbles = [];

    const portrait = height > width;
    const sidePadding = portrait ? 0 : width * 0.01;
    const topHud = portrait ? 34 : 74;
    const bottomHud = portrait ? 30 : 64;

    const usableWidth = width - sidePadding * 2;
    const usableHeight = height - topHud - bottomHud;

    this.cols = portrait ? 16 : 32;

    const widthBasedCell = usableWidth / this.cols;
    const targetRows = portrait ? Math.max(10, Math.floor(usableHeight / (usableWidth / this.cols))) : 12;
    this.cell = portrait ? Math.max(12, Math.min(widthBasedCell, usableHeight / targetRows)) : Math.min(widthBasedCell, usableHeight / targetRows);
    this.rows = portrait ? Math.max(10, Math.floor(usableHeight / this.cell)) : 12;

    const radius = this.cell * 0.46;

    const offsetX = (width - this.cols * this.cell) / 2;
    const offsetY = topHud + this.cell * 0.2;

    for (let row = 0; row < this.rows; row++) {

        for (let col = 0; col < this.cols; col++) {

            this.bubbles.push(
                new Bubble(
                    row,
                    col,
                    offsetX + col * this.cell + this.cell / 2,
                    offsetY + row * this.cell + this.cell / 2,
                    radius
                )
            );

        }

    }

}      update(dt) {

            this.time += dt;

            const now = performance.now();

            for (const bubble of this.bubbles) {

                bubble.update(dt, this.time);

                // istek zaštite

                if (
                    bubble.state === "protected" &&
                    bubble.protectedUntil > 0 &&
                    now > bubble.protectedUntil
                ) {

                    bubble.state = "normal";
                    bubble.protectedUntil = 0;

                }

            }

        }

        draw(ctx) {

            for (const bubble of this.bubbles) {

                bubble.draw(
                    ctx,
                    this.time
                );

            }

        }

        getBubbleAt(x, y) {

            for (const bubble of this.bubbles) {

                const dx =
                    bubble.x - x;

                const dy =
    (bubble.renderY ?? bubble.y) - y;

                const dist =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );

               const touchScale = (canvas.height > canvas.width) ? 1.32 : 1.16;

               if (dist <= bubble.radius * touchScale) {

                    return bubble;

                }

            }

            return null;

        }

        getNeighbours(bubble) {

            const result = [];

            const dirs = [

                [-1,-1],
                [-1,0],
                [-1,1],

                [0,-1],
                [0,1],

                [1,-1],
                [1,0],
                [1,1]

            ];

            for (const dir of dirs) {

                const row =
                    bubble.row + dir[0];

                const col =
                    bubble.col + dir[1];

                const n =
                    this.getBubble(
                        row,
                        col
                    );

                if (n)
                    result.push(n);

            }

            return result;

        }

        getBubble(row, col) {

            if (
                row < 0 ||
                col < 0 ||
                row >= this.rows ||
                col >= this.cols
            )
                return null;

            return this.bubbles[
                row * this.cols + col
            ];

        }

        protect(bubble) {

            if (!bubble) return;

            if (bubble.state !== "normal")
                return;

            bubble.state = "protected";

            // štit traje 10 sekundi

            bubble.protectedUntil =
                performance.now() + 10000;

            bubble.scale = 1.25;

        }

        infect(bubble) {

            if (!bubble) return;

            if (
                bubble.state === "protected" ||
                bubble.state === "dead"
            )
                return;

            bubble.state = "virus";

            bubble.scale = 1.2;

            bubble.infected = true;

        }

        kill(bubble) {

            if (!bubble) return;

            bubble.state = "dead";

            bubble.scale = .9;

            bubble.infected = false;

        }

        clear() {

            for (const bubble of this.bubbles) {

                bubble.state = "normal";

                bubble.protectedUntil = 0;

                bubble.infected = false;

            }

        }

    }


const gameBoard =
new Board();



function createBoard(){

    gameBoard.create(
        gameWidth,
        gameHeight
    );

    if (typeof setupBossLevelIfNeeded === "function") {
        setupBossLevelIfNeeded();
    }

}



function updateBoard(dt){

    gameBoard.update(dt);

}



function drawBoard(ctx){

    gameBoard.draw(ctx);

}/* ==========================================================
   Bubble Virus
   board.js (3/3)
========================================================== */

// ----------------------
// Brush helper
// ----------------------

function protectAt(x, y, radius = 35) {

    const r2 = radius * radius;

    for (const bubble of gameBoard.bubbles) {

        if (bubble.state !== "normal")
            continue;

        const dx = bubble.x - x;
        const dy = bubble.y - y;

        if ((dx * dx + dy * dy) <= r2) {

            gameBoard.protect(bubble);

        }

    }

}

// ----------------------
// Random bubble
// ----------------------

function getRandomNormalBubble() {

    const free =
        gameBoard.bubbles.filter(
            b => b.state === "normal"
        );

    if (free.length === 0)
        return null;

    return free[
        Math.floor(
            Math.random() * free.length
        )
    ];

}

// ----------------------
// Virus helpers
// ----------------------

function getVirusBubbles() {

    return gameBoard.bubbles.filter(
        b => b.state === "virus"
    );

}

function getProtectedCount() {

    return gameBoard.bubbles.filter(
        b => b.state === "protected"
    ).length;

}

function getDeadCount() {

    return gameBoard.bubbles.filter(
        b => b.state === "dead"
    ).length;

}

function getVirusCount() {

    return gameBoard.bubbles.filter(
        b => b.state === "virus"
    ).length;

}

function getNormalCount() {

    return gameBoard.bubbles.filter(
        b => b.state === "normal"
    ).length;

}

// ----------------------
// Reset board
// ----------------------

function resetBoard() {

    gameBoard.clear();

}

// ----------------------
// Debug
// ----------------------

window.gameBoard = gameBoard;


