let balls = [];

function setup() {
  createCanvas(600, 400);
  
  // create 3 balls with different starting colors
  balls.push(new Ball(100, 100, 3, 2, color(255, 0, 0)));   // red
  balls.push(new Ball(200, 200, -2, 3, color(0, 0, 255))); // blue
  balls.push(new Ball(300, 150, 2, -3, color(255, 255, 0))); // yellow
}

function draw() {
  background(220);
  
  for (let b of balls) {
    b.move();
    b.checkBounce();
    b.display();
  }
}

// Ball class
class Ball {
  constructor(x, y, dx, dy, col) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.r = 20;
    this.col = col;
  }
  
  move() {
    this.x += this.dx;
    this.y += this.dy;
  }
  
  checkBounce() {
    if (this.x - this.r <= 0 || this.x + this.r >= width) {
      this.dx *= -1;
      this.changeColor();
    }
    if (this.y - this.r <= 0 || this.y + this.r >= height) {
      this.dy *= -1;
      this.changeColor();
    }
  }
  
  changeColor() {
    // pick a random new color that’s different from current
    let newColor;
    do {
      newColor = color(random(255), random(255), random(255));
    } while (newColor.toString() === this.col.toString());
    this.col = newColor;
  }
  
  display() {
    fill(this.col);
    noStroke();
    ellipse(this.x, this.y, this.r * 2, this.r * 2);
  }
}
