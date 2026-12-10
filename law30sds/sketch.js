async function setup() {
  let { w, h } = calculateCanvasSize();
  createCanvas(w, h);

  noStroke();

  await loadJSONs();
  await loadImages();
  await loadFonts();
  await loadAudio();

  buildLookupTable();

  //THIS IS FOR TEMP TESTING
  
}

function draw() {
  background(0);

  if (state === "START") {
    startMenu();
  }

  else if (state === "DIALOG" || state === 'CHOICEDIALOG' || state ===  'RESULTDIALOG' || state === "FALSEOBJECTION") {
    drawDialog();
  }

  else if (state === 'CHOICE') {
    drawChoice();
  }

  else if (state === 'CROSSEXAMINE') {
    drawCrossExamine();
  }

  if (substateCounter > 0) {
    drawSubstate();
  }

  mouseIsClicked = false;
}

function startMenu() {
  push();

  fill(255);
  textAlign(CENTER,CENTER);
  textSize(50*WINDOWMULTIPLIER);
  text("CLICK TO START",width/2,height/2);

  pop();

  if (mouseIsClicked) {
    state = "DIALOG";
    currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
    currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
    currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
    currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
    currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
    currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
    currentDialog++;
  }
}

function mouseClicked() {
  mouseIsClicked = true;
}

function keyPressed() {
  if (keyCode === 13) {
    if (state === "DIALOG" || state ===  "CROSSEXAMINE") {
      if (currentTextPos >= currentText.length) {
        if (currentDialog    < currentCase.days[currentDay].sections[currentSection].dialogs.length) {
          currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
          currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
          currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
          currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
          currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
          currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          if (currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].substate) {
            substate = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].substate;
            substateCounter = 60;
          }
          currentDialog++;
        }
        else {
          if (currentCase.days[currentDay].sections[currentSection].gotoSection) {
            currentSection = currentCase.days[currentDay].sections[currentSection].gotoSection;
          }
          else {
            currentSection++;
          }
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog       = 0;

          state = currentCase.days[currentDay].sections[currentSection].state;
          if (state === "DIALOG" || state ===  "CROSSEXAMINE") {
            currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
            currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
            currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
            currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
            currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
            currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
            currentTextPos      = 0;
            currentTextDelayPos = 0;
            currentDialog++;
          }
        }
      }
      else {
        currentTextPos = currentText.length;
      }
    }
    else if (state === "RESULTDIALOG") {
      if (currentTextPos >= currentText.length) {
        if (currentDialog    < currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs.length) {
          currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].name;
          currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].text;
          currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].speed;
          currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].background][0];
          currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].image];
          currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].background][1];
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          if (currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].substate) {
            substate = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].substate;
            substateCounter = 60;
          }
          currentDialog++;
        }
        else {
          if (currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.gotoSection) {
            currentSection = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.gotoSection;
          }
          else {
            currentSection++;
          }

          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog       = 0;

          state = currentCase.days[currentDay].sections[currentSection].state;
          if (state === "DIALOG" || state ===  "CROSSEXAMINE") {
            currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
            currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
            currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
            currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
            currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
            currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
            currentTextPos      = 0;
            currentTextDelayPos = 0;
            currentDialog++;
          }
        }
      }
      else {
        currentTextPos = currentText.length;
      }
    }
    else if (state === "FALSEOBJECTION") {
      if (currentTextPos >= currentText.length) {
        if (currentDialog    < currentCase.falseObjection.length) {
          currentName         = currentCase.falseObjection[currentDialog].name;
          currentText         = currentCase.falseObjection[currentDialog].text;
          currentTextDelay    = currentCase.falseObjection[currentDialog].speed;
          currentBG           = lookupTable[currentCase.falseObjection[currentDialog].background][0];
          currentMG           = lookupTable[currentCase.falseObjection[currentDialog].image];
          currentFG           = lookupTable[currentCase.falseObjection[currentDialog].background][1];
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog++;
          if (currentDialog === currentCase.falseObjection.length) {
            substate = "OVERRULED";
            substateCounter = 60;
          }
        }
        else {
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog       = 0;

          state = "CROSSEXAMINE";
          if (state === "DIALOG" || state ===  "CROSSEXAMINE") {
            currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
            currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
            currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
            currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
            currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
            currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
            currentTextPos      = 0;
            currentTextDelayPos = 0;
            currentDialog++;
          }
        }
      }
      else {
        currentTextPos = currentText.length;
      }
    }
    else if (state === "CHOICEDIALOG") {
      if (currentTextPos >= currentText.length) {
        if (currentDialog    < currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs.length) {
          currentName         = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].name;
          currentText         = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].text;
          currentTextDelay    = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].speed;
          currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].background][0];
          currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].image];
          currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].background][1];
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog++;
        }
        else {
          currentSection      = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.gotoSection;
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog       = 0;

          state = currentCase.days[currentDay].sections[currentSection].state;

          if (state === "DIALOG" || state ===  "CROSSEXAMINE") {
            currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
            currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
            currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
            currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
            currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
            currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
            currentTextPos      = 0;
            currentTextDelayPos = 0;
            currentDialog++;
          }
        }
      }
      else {
        currentTextPos = currentText.length;
      }
    }
    else if (state === "CHOICE") {
      state               = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.state;
      currentName         = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].name;
      currentText         = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].text;
      currentTextDelay    = currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].speed;
      currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].background][0];
      currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].image];
      currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].choices[currentChoice].dialog.dialogs[currentDialog].background][1];
      currentDialog++;
    }
  }
  if (keyCode === 32) {
    if (state === "CROSSEXAMINE") {
      if (currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog - 1].isObjectable === true) {
        currentSavedDialog  = currentDialog - 1;
        currentDialog       = 0;
        state               = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.state;
        currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].name;
        currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].text;
        currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].speed;
        currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].background][0];
        currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].image];
        currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentSavedDialog].result.dialogs[currentDialog].background][1];
        currentDialog++;
        substate = "OBJECTION";
        substateCounter = 60;
      }
      else {
        state = "FALSEOBJECTION";
        currentTextPos      = 0;
        currentTextDelayPos = 0;
        currentDialog       = 0;

        currentName         = currentCase.falseObjection[currentDialog].name;
        currentText         = currentCase.falseObjection[currentDialog].text;
        currentTextDelay    = currentCase.falseObjection[currentDialog].speed;
        currentBG           = lookupTable[currentCase.falseObjection[currentDialog].background][0];
        currentMG           = lookupTable[currentCase.falseObjection[currentDialog].image];
        currentFG           = lookupTable[currentCase.falseObjection[currentDialog].background][1];
        currentDialog++;
        substate = "OBJECTION";
        substateCounter = 60;
      }
    }
  }
  if (keyCode === 38) {
    if (state === "CHOICE") {
      currentChoice--;
      if (currentChoice < 0) {
        currentChoice = currentCase.days[currentDay].sections[currentSection].choices.length - 1;
      }
    }
  }
  if (keyCode === 40) {
    if (state === "CHOICE") {
      currentChoice++;
      if (currentChoice >= currentCase.days[currentDay].sections[currentSection].choices.length) {
        currentChoice = 0;
      }
    }
  }
}