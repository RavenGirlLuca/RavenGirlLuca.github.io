function drawChoice() {
  push();

  //DRAWS BG AND CHARACTER
  image(currentBG, 0, 0, width, height);
  image(currentMG, 0, 0, width, height);
  image(currentFG, 0, 0, width, height);

  fill(13,0,25,210);
  stroke(255, 255, 255, 170);
  strokeWeight(3*WINDOWMULTIPLIER);
  rect(
    16 * WINDOWMULTIPLIER,
    16 * WINDOWMULTIPLIER,
    width/2, 
    height - (32 * WINDOWMULTIPLIER)
  );

  for (let i = 0; i < currentCase.days[currentDay].sections[currentSection].choices.length; i++) {
    rect(
      32 * WINDOWMULTIPLIER,
      32 * WINDOWMULTIPLIER + (i * 138 * WINDOWMULTIPLIER),
      width/2 - (32 * WINDOWMULTIPLIER), 
      124 * WINDOWMULTIPLIER
    );
    //currentCase.days[currentDay].sections[currentSection].choices[i]
  }

  pop();
}