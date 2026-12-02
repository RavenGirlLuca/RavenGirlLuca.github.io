// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let balls = [];

class Ball {
  constructor(x, y, r, vx, vy) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.vx = vx;
    this.vy = vy;
    this.color = color(random(0,255), 255, 255);
  }

  draw() {
    fill(this.color);
    circle(this.x, this.y, this.r*2);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    //WALL COLLISION
    if (this.x > width) {
      this.x -= width;
    }

    else if (this.x < 0) {
      this.x += width;
    }

    if (this.y > height) {
      this.y -= height;
    }

    else if (this.y < 0) {
      this.y += height;
    }
  }
} 

async function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode("hsb");
  noStroke();
}

function draw() {
  background(0);

  for(let ball of balls) {
    ball.update();
    ball.draw();
  }
}

function mousePressed() {
  balls.push(new Ball(mouseX, mouseY, random(5,25), random(-10, 10), random(-10, 10)));
}
