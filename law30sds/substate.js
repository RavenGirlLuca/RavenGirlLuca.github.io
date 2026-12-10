function drawSubstate() {
  if (substate === "OBJECTION") {
    push();
    imageMode(CENTER);
    image(objectionImg,width/2,height/2,width,height);  
    pop();

    if (substateCounter >= 60) {
      objection02.play();
    }
  }

  else if (substate === "OBJECTIONCROWN") {
    push();
    imageMode(CENTER);
    //image(objectionImg,width/2,height/2,width,height);  
    pop();

    if (substateCounter >= 60) {
      objection01.play();
    }
  }

  else if (substate === "SUSTAINED") {
    push();
    imageMode(CENTER);
    //image(objectionImg,width/2,height/2,width,height);  
    pop();

    if (substateCounter >= 60) {
      sustained01.play();
    }
  }

  else if (substate === "OVERRULED") {
    push();
    imageMode(CENTER);
    //image(objectionImg,width/2,height/2,width,height);  
    pop();

    if (substateCounter >= 60) {
      overruled01.play();
    }
  }

  substateCounter--;
}