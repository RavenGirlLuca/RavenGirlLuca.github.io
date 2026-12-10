function drawCrossExamine() {
  //TYPEWRITER EFFECT
  if (currentTextPos < currentText.length) {
    currentTextDelayPos++;
        
    if (currentTextDelayPos >= currentTextDelay) {
      currentTextPos++;
      currentTextDelayPos = 0;

      try {
        if (currentTextPos % 2 == 0) {
          bip.play();
        }
      }
      catch {}
    }
  }

  //TEXT AND DIALOG BOX
  push();

  //DRAWS BG AND CHARACTER
  image(currentBG, 0, 0, width, height);
  image(currentMG, 0, 0, width, height);
  image(currentFG, 0, 0, width, height);

  //DIALOG BOX
  fill(13,0,25,210);
  stroke(255, 255, 255, 170);
  strokeWeight(3*WINDOWMULTIPLIER);
  rect(
    -5,
    height * (3/5),
    width + 10, 
    height * (4/11)
  );

  //CHARACTER NAME
  noStroke();
  textFont(umbara);
  textAlign(LEFT, CENTER);
  fill(255);
  textSize(48 * WINDOWMULTIPLIER);

  text(
    currentName,
    16 * WINDOWMULTIPLIER, 
    height * (3/5) + 40 * WINDOWMULTIPLIER
  );

  //TEXT/DIALOG
  textSize(24 * WINDOWMULTIPLIER);

  text(
    currentText.substring(0 ,currentTextPos),
    64 * WINDOWMULTIPLIER, 
    height * (3/5) + height * (2/11) + 25 * WINDOWMULTIPLIER
  );

  //ENTER TO GO TO NEXT DIALOG
  if (currentTextPos >= currentText.length) {
    textAlign(RIGHT, CENTER);

    text(
      "OBJECT [SPACE]",
      width - 16 * WINDOWMULTIPLIER, 
      height * (4/5) + 32 * WINDOWMULTIPLIER
    );

    text(
      "[ENTER]",
      width - 16 * WINDOWMULTIPLIER, 
      height * (4/5) + 64 * WINDOWMULTIPLIER
    );
  }

  pop();
}