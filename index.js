console.log("hello world");

playing1 = false;
const context = new AudioContext();

const osc = context.createOscillator();
osc.type = "sine";
osc.frequency.value = 130.81;

const gain = context.createGain();
gain.gain.value = 0.2;

osc.connect(gain).connect(context.destination);
osc.start();
context.suspend();

document.getElementById("start").addEventListener("click", async () => {
    if (!playing1) {
        playing1 = true;
        context.resume();
    } else {
        playing1 = false;
        context.suspend();
    }
});

playing2 = false;
const context2 = new AudioContext();

const osc2 = context2.createOscillator();
osc2.type = "sine";
osc2.frequency.value = 164.81;

const gain2 = context2.createGain();
gain2.gain.value = 0.15;

osc2.connect(gain2).connect(context2.destination);
osc2.start();
context2.suspend();

document.getElementById("start2").addEventListener("click", async () => {
    if (!playing2) {
        playing2 = true;
        context2.resume();
    } else {
        playing2 = false;
        context2.suspend();
    }
});

playing3 = false;
const context3 = new AudioContext();

const osc3 = context3.createOscillator();
osc3.type = "sine";
osc3.frequency.value = 196;

const gain3 = context3.createGain();
gain3.gain.value = 0.15;

osc3.connect(gain3).connect(context3.destination);
osc3.start();
context3.suspend();

document.getElementById("start3").addEventListener("click", async () => {
    if (!playing3) {
        playing3 = true;
        context3.resume();
    } else {
        playing3 = false;
        context3.suspend();
    }
});