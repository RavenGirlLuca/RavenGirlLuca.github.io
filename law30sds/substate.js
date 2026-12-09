function drawSubstate() {
  if (substate === "OBJECTION") {
    push();
    imageMode(CENTER);
    image(objectionImg,width/2,height/2,width,height);  
    pop();
  }
  substateCounter--;
}