let particles = [];

const PARTICLE_COUNT = 220;
const REPEL_RADIUS = 110;

function setup() {
  createCanvas(700, 700);
  initializeParticles();
}

function initializeParticles() {
  particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    let y = random(130, 570);
    let progress = map(y, 130, 570, 0, 1);
    let halfWidth = progress * 215;
    let x = width / 2 + random(-halfWidth, halfWidth);

    particles.push(new Particle(x, y));
  }
}

function draw() {
  background(8, 12, 28, 24);

  // 처음 입자가 있던 자리의 희미한 기억
  for (let p of particles) {
    noStroke();
    fill(120, 150, 210, 18);
    circle(p.home.x, p.home.y, 3);
  }

  for (let p of particles) {
    p.update();
    p.display();
  }

  // 마우스의 영향 범위
  noFill();
  stroke(150, 190, 255, 25);
  strokeWeight(1);
  circle(mouseX, mouseY, REPEL_RADIUS * 2);
}

class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.home = this.pos.copy();
    this.vel = createVector(0, 0);

    this.disturbed = false;
    this.triggered = false;
    this.willReturn = random() < 0.55;

    this.target = null;
    this.size = random(2, 4);
  }

  update() {
    let mousePos = createVector(mouseX, mouseY);
    let distToMouse = p5.Vector.dist(this.pos, mousePos);

    // 마우스가 처음 가까워졌을 때 한 번만 밀려남
    if (distToMouse < REPEL_RADIUS && !this.triggered) {
      this.triggered = true;
      this.disturbed = true;

      let direction = p5.Vector.sub(this.pos, mousePos);

      if (direction.mag() < 0.001) {
        direction = p5.Vector.random2D();
      }

      direction.normalize();
      direction.mult(random(3, 7));
      this.vel.add(direction);

      if (!this.willReturn) {
        this.target = this.pos.copy();
        this.target.add(
          p5.Vector.random2D().mult(random(90, 160))
        );
      }
    }

    if (this.disturbed) {
      if (this.willReturn) {
        let homeForce = p5.Vector.sub(this.home, this.pos);
        homeForce.mult(0.012);
        this.vel.add(homeForce);
      } else if (this.target !== null) {
        let targetForce = p5.Vector.sub(this.target, this.pos);
        targetForce.mult(0.012);
        this.vel.add(targetForce);
      }

      this.vel.add(p5.Vector.random2D().mult(0.015));
    }

    this.vel.mult(0.97);
    this.vel.limit(5);
    this.pos.add(this.vel);
  }

  display() {
    // 원래 위치와 현재 위치를 잇는 흔적
    if (this.disturbed) {
      stroke(140, 180, 240, 45);
      strokeWeight(0.8);
      line(
        this.home.x,
        this.home.y,
        this.pos.x,
        this.pos.y
      );
    }

    noStroke();

    if (!this.disturbed) {
      fill(235, 242, 255, 230);
    } else if (this.willReturn) {
      fill(180, 215, 255, 220);
    } else {
      fill(120, 155, 220, 190);
    }

    circle(this.pos.x, this.pos.y, this.size);
  }
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    initializeParticles();
  }
}
