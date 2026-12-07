function drawDialog() {
  text(currentText.substring(0, currentTextPos), 50, 50);

  if (currentTextPos < currentText.length) {
    currentTextDelayPos++;
        
    if (currentTextDelayPos >= currentTextDelay) {
      currentTextPos++;
      currentTextDelayPos = 0;
    }
  }
}