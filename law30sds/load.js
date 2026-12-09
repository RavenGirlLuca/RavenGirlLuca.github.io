//GLOBAL VARIABLES

let state = "DIALOG";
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

//LOOKUP TABLE

let lookupTable = {};

function buildLookupTable() {
  lookupTable = {
    defendantBG,
    prosecuterBG,
    judgeBG,
    defendantImg,
    prosecuterImg,
    judgeImg
  };
}