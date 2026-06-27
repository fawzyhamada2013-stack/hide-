/*====================================================
File Name: game-sounds.js
ضع هذا الملف بجانب index.html و script.js
لا يحتاج إلى أي ملفات MP3
====================================================*/

const AudioEngine = new (window.AudioContext || window.webkitAudioContext)();

function sound(freq,time,length,type="sine",volume=0.2){

const osc=AudioEngine.createOscillator();
const gain=AudioEngine.createGain();

osc.type=type;
osc.frequency.setValueAtTime(freq,time);

gain.gain.setValueAtTime(volume,time);
gain.gain.exponentialRampToValueAtTime(0.0001,time+length);

osc.connect(gain);
gain.connect(AudioEngine.destination);

osc.start(time);
osc.stop(time+length);

}

/* صوت الفوز */

function playWinSound(){

let t=AudioEngine.currentTime;

sound(523,t,0.15,"triangle");
sound(659,t+0.15,0.15,"triangle");
sound(784,t+0.30,0.15,"triangle");
sound(1046,t+0.45,0.20,"triangle");
sound(1318,t+0.65,0.35,"triangle");

}

/* صوت الخسارة */

function playLoseSound(){

let t=AudioEngine.currentTime;

sound(330,t,0.20,"sawtooth");
sound(250,t+0.20,0.20,"sawtooth");
sound(200,t+0.40,0.20,"sawtooth");
sound(160,t+0.60,0.45,"square");

}

/* ضحكة شريرة */

function playLaughSound(){

let t=AudioEngine.currentTime;

for(let i=0;i<8;i++){

sound(
240+(i%2)*90,
t+i*0.10,
0.08,
"square",
0.18
);

}

}

/* بكاء */

function playCrySound(){

let t=AudioEngine.currentTime;

sound(620,t,0.22,"sine");
sound(560,t+0.22,0.22,"sine");
sound(490,t+0.44,0.22,"sine");
sound(420,t+0.66,0.30,"sine");

}

/* تصفيق */

function playClapSound(){

let t=AudioEngine.currentTime;

for(let i=0;i<12;i++){

sound(
900+Math.random()*500,
t+i*0.05,
0.025,
"square",
0.25
);

}

}

/* احتفال كامل */

function playVictory(){

playWinSound();

setTimeout(playClapSound,900);

}

/* خسارة كاملة */

function playDefeat(){

playLoseSound();

setTimeout(playLaughSound,900);

setTimeout(playCrySound,1900);

}