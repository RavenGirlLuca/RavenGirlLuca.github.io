//GLOBAL VARIABLES

let currentState = "DIALOG";

let currentDialog         = "";
let currentDialogPos      = 0;
let currentDialogDelay    = 6;
let currentDialogDelayPos = 0;

//LOAD JSON

let currentCase;

async function loadJSONs() {
    //Load JSONs
    currentCase = await loadJSON('/law30sds/assets/rvcomeau.json');
}