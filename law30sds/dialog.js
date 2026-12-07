function drawDialog() {
    text(currentDialog.substring(0, currentDialogPos), 50, 50);

    if (currentDialogPos < currentDialog.length) {
        currentDialogDelayPos++;
        
        if (currentDialogDelayPos >= currentDialogDelay) {
          currentDialogPos++;
          currentDialogDelayPos = 0;
        }
      }
}