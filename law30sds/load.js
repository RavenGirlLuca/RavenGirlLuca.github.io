//GLOBAL VARIABLES

let state = "DIALOG";

let currentText           = "";
let currentTextPos      = 0;
let currentTextDelay    = 6;
let currentTextDelayPos = 0;

let currentDay = 0;
let currentSection = 0;
let currentDialog = 0;

//LOAD JSON

let currentCase;

async function loadJSONs() {
  //Load JSONs
  currentCase = await loadJSON('/law30sds/assets/rvcomeau.json');
}