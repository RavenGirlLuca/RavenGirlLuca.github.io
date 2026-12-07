async function setup() {
  let { w, h } = calculateCanvasSize();
  createCanvas(w, h);
  await loadJSONs();
}

function draw() {
  background(220);
  if (state === "DIALOG") {
    drawDialog();
  }
}

function keyPressed() {
  if (keyCode === 13) {
    if (state === "DIALOG") {
      currentText         = currentCase.days[currentDay].sections[currentSection].dialogs[0].text;
      currentTextDelay    = currentCase.days[0].sections[0].dialogs[0].speed;
      currentTextPos      = 0;
      currentTextDelayPos = 0;
    }
  }
}