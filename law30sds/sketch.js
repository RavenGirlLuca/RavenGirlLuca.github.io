async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadJSONs()
}

function draw() {
  background(220);
  drawDialog();
}

function keyPressed() {
  if (keyCode === 13) {
    currentDialog         = currentCase.name;
    currentDialogPos      = 0;
    currentDialogDelayPos = 0;
  }
}