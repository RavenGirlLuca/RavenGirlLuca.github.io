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
    stroke(255, 255, 255, 170);

    if (i === currentChoice) {
      fill(54,0,100,210);
    }
    else {
      fill(13,0,25,210);
    }

    rect(
      32 * WINDOWMULTIPLIER,
      32 * WINDOWMULTIPLIER + (i * 138 * WINDOWMULTIPLIER),
      width/2 - (32 * WINDOWMULTIPLIER), 
      124 * WINDOWMULTIPLIER
    );

    noStroke();
    textFont(umbara);
    textAlign(CENTER, TOP);
    fill(255);
    textSize(32 * WINDOWMULTIPLIER);
    
    text(
      currentCase.days[currentDay].sections[currentSection].choices[i].name,
      32 * WINDOWMULTIPLIER + ((width/2 - (32 * WINDOWMULTIPLIER))/2),
      38 * WINDOWMULTIPLIER + (i * 138 * WINDOWMULTIPLIER),
    );

    textSize(16 * WINDOWMULTIPLIER);
    textAlign(CENTER, CENTER);

    text(
      currentCase.days[currentDay].sections[currentSection].choices[i].description,
      32 * WINDOWMULTIPLIER + ((width/2 - (32 * WINDOWMULTIPLIER))/2),
      108 * WINDOWMULTIPLIER + (i * 138 * WINDOWMULTIPLIER),
    );
    //currentCase.days[currentDay].sections[currentSection].choices[i]
  }

  pop();
}