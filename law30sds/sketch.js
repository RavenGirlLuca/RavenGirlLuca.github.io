async function setup() {
  let { w, h } = calculateCanvasSize();
  createCanvas(w, h);

  noStroke();

  await loadJSONs();
  await loadImages();
  await loadFonts();

  buildLookupTable();

  //THIS IS FOR TEMP TESTING
  currentName         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].name;
  currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].text;
  currentTextDelay    = currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].speed;
  currentBG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][0];
  currentMG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].image];
  currentFG           = lookupTable[currentCase.days[currentDay].sections[currentSection].dialogs[currentDialog].background][1];
  currentDialog++;
}

function draw() {
  background(0);

  console.log(lookupTable);

  if (state === "DIALOG") {
    drawDialog();
  }

  else if (state === 'CHOICE') {

  }

  else if (state === 'EVIDENCE') {

  }
}

function keyPressed() {
  if (keyCode === 13) {
    if (state === "DIALOG") {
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
          currentDialog++;
        }
        else {
          currentSection++;
          currentTextPos      = 0;
          currentTextDelayPos = 0;
          currentDialog      = 0

          state = currentCase.days[currentDay].sections[currentSection].state;
        }
      }
      else {
        currentTextPos = currentText.length;
      }
    }
  }
}