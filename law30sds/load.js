//GLOBAL VARIABLES

let state = "START";
let mouseIsClicked;

let currentName         = "";
let currentText         = "";
let currentTextPos      = 0;
let currentTextDelay    = 6;
let currentTextDelayPos = 0;

let currentDay = 0;
let currentSection = 0;
let currentDialog = 0;
let currentSavedDialog;

let currentBG;
let currentMG;
let currentFG;

let currentChoice = 0;

//SUBSTATE VARIABLES

let substate = "null";
let substateCounter = 0;

//LOAD IAMGES

let defendantBG;
let prosecuterBG;
let judgeBG;
let defendantImg;
let prosecuterImg;
let judgeImg;
let objectionImg;

async function loadImages() {
  //Load Images
  defendantBG = [
    await loadImage('/law30sds/assets/programmerArt/defendantBG.png'),
    await loadImage('/law30sds/assets/programmerArt/defendantFG.png')
  ];

  prosecuterBG= [
    await loadImage('/law30sds/assets/programmerArt/prosecuterBG.png'),
    await loadImage('/law30sds/assets/programmerArt/prosecuterFG.png')
  ];

  judgeBG= [
    await loadImage('/law30sds/assets/programmerArt/judgeBG.png'),
    await loadImage('/law30sds/assets/programmerArt/judgeFG.png')
  ];

  defendantImg = await loadImage('/law30sds/assets/programmerArt/defendantMG.png');
  prosecuterImg = await loadImage('/law30sds/assets/programmerArt/prosecuterMG.png');
  judgeImg = await loadImage('/law30sds/assets/programmerArt/judgeMG.png');

  objectionImg = await loadImage('/law30sds/assets/programmerArt/objection.png');
}

//LOAD JSON

let currentCase;

async function loadJSONs() {
  //Load JSONs
  currentCase = await loadJSON('/law30sds/assets/rvcomeau.json');
}

//LOAD FONTS

let umbara;

async function loadFonts() {
  //Load Fonts
  umbara = await loadFont('/law30sds/assets/fonts/Umbara.otf');
}

//LOAD AUDIO

let bip;
let objection01;
let objection02;
let overruled01;
let sustained01;

async function loadAudio() {
  //Load Audio
  bip = await loadSound('/law30sds/assets/audio/sfx-bip.wav');
  objection01 = await loadSound('/law30sds/assets/audio/objection01.ogg');
  objection02 = await loadSound('/law30sds/assets/audio/objection02.ogg');
  overruled01 = await loadSound('/law30sds/assets/audio/overruled01.ogg');
  sustained01 = await loadSound('/law30sds/assets/audio/sustained01.ogg');
}

//LOOKUP TABLE

let lookupTable = {};

function buildLookupTable() {
  lookupTable = {
    objection01,
    objection02,
    overruled01,
    sustained01,
    defendantBG,
    prosecuterBG,
    judgeBG,
    defendantImg,
    prosecuterImg,
    judgeImg
  };
}