
let particles = [];
const PARTICLE_COUNT = 180;
const REPEL_RADIUS = 105;

function setup() {
  createCanvas(700, 700);
  background(8, 12, 28);

  // 하나의 유기적인 덩어리로 입자 배치
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    let angle = random(TWO_PI);
    let radius = random(10, 125);

    let x = width / 2 + cos(angle) * radius * 1.2;
    let y = height / 2 + sin(angle) * radius * 0.85;

    particles.push(new Particle(x, y));
  }
}

function draw() {
  // 이전 화면을 조금씩 남겨 움직임의 흔적 표현
  background(8, 12, 28, 28);

  for (let p of particles) {
    p.update();
    p.display();
  }

  // 마우스 접근 범위 표시
  if (mouseX >= 0 && mouseX <= width &&
      mouseY >= 0 && mouseY <= height) {
    noFill();
    stroke(180, 200, 255, 35);
    strokeWeight(1);
    circle(mouseX, mouseY, REPEL_RADIUS * 2);
  }
}

class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.home = this.pos.copy();

    this.vel = createVector(0, 0);
    this.memoryTarget = null;

    this.released = false;
    this.size = random(2, 4);
  }

  update() {
    let mousePos = createVector(mouseX, mouseY);
    let distToMouse = p5.Vector.dist(this.pos, mousePos);

    // 처음 접근했을 때 한 번만 반응
    if (!this.released && distToMouse < REPEL_RADIUS) {
      this.released = true;

      // 마우스 반대 방향으로 이동
      let direction = p5.Vector.sub(this.pos, mousePos);

      if (direction.mag() < 0.001) {
        direction = p5.Vector.random2D();
      }

      direction.normalize();

      // 입자마다 서로 다른 새로운 위치를 기억
      this.memoryTarget = this.pos.copy();
      this.memoryTarget.add(
        direction.mult(random(90, 160))
      );
      this.memoryTarget.add(
        p5.Vector.random2D().mult(random(10, 35))
      );

      // 처음 밀려나는 힘
      this.vel.add(direction.mult(0.5));
    }

    // 한 번 흩어진 입자는 새로운 위치에 머무름
    if (this.released) {
      let correction = p5.Vector.sub(
        this.memoryTarget,
        this.pos
      );

      correction.mult(0.018);
      this.vel.add(correction);

      // 미세하게 흔들리는 움직임
      let drift = p5.Vector.random2D();
      drift.mult(0.015);
      this.vel.add(drift);

      this.vel.mult(0.94);
      this.vel.limit(3);
      this.pos.add(this.vel);
    }
  }

  display() {
    // 원래 입자가 있던 자리
    if (this.released) {
      stroke(150, 180, 230, 45);
      strokeWeight(0.8);
      line(
        this.home.x,
        this.home.y,
        this.pos.x,
        this.pos.y
      );

      noStroke();
      fill(150, 180, 230, 35);
      circle(this.home.x, this.home.y, 3);
    }

    // 현재 입자
    noStroke();

    if (this.released) {
      fill(210, 225, 255, 220);
    } else {
      fill(245, 248, 255, 230);
    }

    circle(this.pos.x, this.pos.y, this.size);
  }
}

// R 키를 누르면 처음 상태로 돌아가기
function keyPressed() {
  if (key === 'r' || key === 'R') {
    particles = [];
    setupParticles();
    background(8, 12, 28);
  }
}

function setupParticles() {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    let angle = random(TWO_PI);
    let radius = random(10, 125);

    let x = width / 2 + cos(angle) * radius * 1.2;
    let y = height / 2 + sin(angle) * radius * 0.85;

    particles.push(new Particle(x, y));
  }
}

