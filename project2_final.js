

let particles = [];

const PARTICLE_COUNT = 220;
const REPEL_RADIUS = 110;

const ornamentColors = [
  "#D9B45B", // 골드
  "#A83F4B", // 버건디
  "#477B68", // 딥그린
  "#829FCB", // 실버블루
  "#F1E9D8"  // 아이보리
];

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
  background(8, 12, 28, 22);

  // 나무 꼭대기의 별
  drawStar(width / 2, 105, 9, 20);

  // 원래 입자가 있던 자리
  for (let p of particles) {
    noStroke();
    fill(130, 160, 210, 22);
    circle(p.home.x, p.home.y, 2.5);
  }

  for (let p of particles) {
    p.update();
    p.display();
  }
}

// 금색 별 장식
function drawStar(x, y, innerRadius, outerRadius) {
  push();
  translate(x, y);

  // 별 주변의 은은한 빛
  noStroke();
  fill(217, 180, 91, 25);
  circle(0, 0, 48);

  // 별 모양
  fill("#E8C66D");
  stroke("#F8E8B0");
  strokeWeight(1);

  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = -HALF_PI + i * PI / 5;
    let radius = i % 2 === 0 ? outerRadius : innerRadius;

    vertex(
      cos(angle) * radius,
      sin(angle) * radius
    );
  }
  endShape(CLOSE);

  pop();
}

class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.home = this.pos.copy();
    this.vel = createVector(0, 0);

    this.triggered = false;
    this.willReturn = random() < 0.55;
    this.target = null;

    // 입자마다 서로 다른 장식 색상
    this.color = color(random(ornamentColors));
    this.size = random(2.5, 4.5);
  }

  update() {
    let mousePos = createVector(mouseX, mouseY);
    let distToMouse = p5.Vector.dist(this.pos, mousePos);

    if (distToMouse < REPEL_RADIUS && !this.triggered) {
      this.triggered = true;

      let direction = p5.Vector.sub(this.pos, mousePos);

      if (direction.mag() < 0.001) {
        direction = p5.Vector.random2D();
      }

      direction.normalize();
      direction.mult(random(4, 7));
      this.vel.add(direction);

      if (!this.willReturn) {
        this.target = this.pos.copy();
        this.target.add(
          p5.Vector.random2D().mult(random(100, 160))
        );
      }
    }

    if (this.triggered) {
      if (this.willReturn) {
        let returnForce = p5.Vector.sub(this.home, this.pos);
        returnForce.mult(0.012);
        this.vel.add(returnForce);
      } else if (this.target !== null) {
        let stayForce = p5.Vector.sub(this.target, this.pos);
        stayForce.mult(0.012);
        this.vel.add(stayForce);
      }

      this.vel.add(p5.Vector.random2D().mult(0.012));
    }

    this.vel.mult(0.97);
    this.vel.limit(5);
    this.pos.add(this.vel);
  }

  display() {
    let movedDistance = p5.Vector.dist(this.home, this.pos);

    // 원래 위치와 현재 위치를 잇는 흔적
    if (this.triggered && movedDistance > 8) {
      stroke(130, 170, 235, 22);
      strokeWeight(0.7);
      line(
        this.home.x,
        this.home.y,
        this.pos.x,
        this.pos.y
      );
    }

    noStroke();

    // 원래 색상을 유지하면서 입자 표현
    let ornament = this.color;

    if (this.triggered) {
      fill(
        red(ornament),
        green(ornament),
        blue(ornament),
        190
      );
    } else {
      fill(
        red(ornament),
        green(ornament),
        blue(ornament),
        235
      );
    }

    circle(this.pos.x, this.pos.y, this.size);
  }
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    initializeParticles();
  }
}
