// Final Project 02 - Experiment 01
// The Closer You Get, The Farther I Drift

let particles = [];
const particleCount = 220;
const repelRadius = 95;

function setup() {
  createCanvas(700, 700);

  // 입자들을 삼각형 크리스마스트리 형태로 배치
  for (let i = 0; i < particleCount; i++) {
    let y = random(120, 560);
    let progress = map(y, 120, 560, 0, 1);
    let halfWidth = progress * 210;

    let x = width / 2 + random(-halfWidth, halfWidth);

    particles.push(new Particle(x, y));
  }
}

function draw() {
  background(10, 15, 30, 35);

  // 입자 업데이트 및 표시
  for (let p of particles) {
    p.update();
    p.display();
  }

  // 마우스 위치 표시
  noFill();
  stroke(120, 160, 210, 35);
  circle(mouseX, mouseY, repelRadius * 2);
}

class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.home = this.pos.copy();
    this.vel = p5.Vector.random2D().mult(0.3);
    this.acc = createVector(0, 0);

    this.released = false;
  }

  update() {
    // 마우스와 입자 사이의 거리
    let mousePos = createVector(mouseX, mouseY);
    let distToMouse = p5.Vector.dist(this.pos, mousePos);
    
    // 마우스가 가까워지면 입자가 흩어짐
    if (!this.released && distToMouse < repelRadius) {
      let force = p5.Vector.sub(this.pos, mousePos);

      if (force.mag() > 0) {
        force.normalize();
        force.mult(5);
        this.vel.add(force);
      }

      // 한 번 흩어진 입자는 자유롭게 움직임
      this.released = true;
    }

    if (this.released) {
      // 자유롭게 흩어진 입자에 작은 불규칙한 움직임 추가
      let drift = p5.Vector.random2D().mult(0.08);
      this.acc.add(drift);

      // 마찰력
      this.vel.mult(0.99);
    } else {
      // 아직 흩어지지 않은 입자는 원래 위치를 유지
      let attraction = p5.Vector.sub(this.home, this.pos);
      attraction.mult(0.025);
      this.acc.add(attraction);

      this.vel.mult(0.96);
    }

    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  display() {
    noStroke();

    if (this.released) {
      fill(170, 205, 255, 180);
    } else {
      fill(235, 240, 255, 220);
    }

    circle(this.pos.x, this.pos.y, 3);
  }
}

// R 키를 누르면 처음 상태로 다시 시작
function keyPressed() {
  if (key === 'r' || key === 'R') {
    particles = [];
    setupParticles();
  }
}

function setupParticles() {
  for (let i = 0; i < particleCount; i++) {
    let y = random(120, 560);
    let progress = map(y, 120, 560, 0, 1);
    let halfWidth = progress * 210;
    let x = width / 2 + random(-halfWidth, halfWidth);

    particles.push(new Particle(x, y));
  }
}
