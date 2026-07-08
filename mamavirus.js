/* Mama Virus */
const MAMA={
 active:false,
 timer:0,
 interval:12
};

function updateMama(dt){
 if(!MAMA.active) return;
 MAMA.timer+=dt;
 if(MAMA.timer>=MAMA.interval){
   MAMA.timer=0;
   spreadMamaVirus();
 }
}

function spawnMamaVirus(){
 MAMA.active=true;
 MAMA.timer=0;
 for(let i=0;i<8;i++) spawnRandomVirus();
}

function spreadMamaVirus(){
 while(getVirusCount()<8){
   spawnRandomVirus();
   if(getVirusCount()>50) break;
 }
}
