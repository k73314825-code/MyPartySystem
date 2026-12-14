// Final Project 02 - Experiment 03
// Remembering the Shape
// 떠나온 자리를 기억하는 입자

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
    // 크리스마스트리 형태의 원래 위치 생성
    let y = random(130, 570);
    let progress = map(y, 130, 570, 0, 1);
    let halfWidth = progress * 215;

    let x = width / 2 + random(-halfWidth, halfWidth);

    particles.push(new Particle(x, y));
  }
}

function draw() {
  // 움직임의 잔상
  background(8, 12, 28, 35);

  for (let p of particles) {
    p.update();
    p.display();
  }

  // 마우스 접근 범위
  if (
    mouseX >= 0 && mouseX <= width &&
    mouseY >= 0 && mouseY <= height
  ) {
    noFill();
    stroke(150, 190, 255, 30);
    strokeWeight(1);
    circle(mouseX, mouseY, REPEL_RADIUS * 2);
  }
}

class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);

    // 처음 트리 형태에서의 위치를 기억
    this.home = this.pos.copy();

    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);

    this.disturbed = false;

    // 입자마다 복귀 여부를 다르게 설정
    this.willReturn = random() < 0.65;

    // 복귀하지 않는 입자가 머물 새로운 위치
    this.memoryTarget = null;

    // 입자마다 다른 복귀 속도
    this.returnStrength = random(0.008, 0.035);

    this.size = random(2, 4);
  }

  update() {
    let mousePos = createVector(mouseX, mouseY);
    let distToMouse = p5.Vector.dist(this.pos, mousePos);

    // 마우스가 가까워지면 입자가 반응
    if (distToMouse < REPEL_RADIUS) {

      this.disturbed = true;

      // 마우스 반대 방향으로 밀려나는 힘
      let repel = p5.Vector.sub(this.pos, mousePos);

      if (repel.mag() < 0.001) {
        repel = p5.Vector.random2D();
      }

      repel.normalize();

      // 가까울수록 반발력이 강해짐
      let strength = map(
        distToMouse,
        0,
        REPEL_RADIUS,
        4.5,
        0
      );

      repel.mult(strength);
      this.acc.add(repel);

      // 돌아오지 않는 입자는 새로운 위치를 기억
      if (!this.willReturn && this.memoryTarget === null) {
        this.memoryTarget = this.pos.copy();

        let offset = p5.Vector.random2D();
        offset.mult(random(90, 170));

        this.memoryTarget.add(offset);
      }
    }

    // 외부의 접근이 끝난 뒤
    if (this.disturbed) {

      if (this.willReturn) {

        // 원래 위치를 향해 천천히 돌아감
        let homeForce = p5.Vector.sub(
          this.home,
          this.pos
        );

        homeForce.mult(this.returnStrength);
        this.acc.add(homeForce);

      } else {

        // 새로운 위치에 머무르려는 힘
        if (this.memoryTarget !== null) {
          let memoryForce = p5.Vector.sub(
            this.memoryTarget,
            this.pos
          );

          memoryForce.mult(0.018);
          this.acc.add(memoryForce);
        }
      }

      // 일부러 완벽하게 안정되지 않는 미세한 흔들림
      let drift = p5.Vector.random2D();
      drift.mult(0.025);
      this.acc.add(drift);

      this.vel.mult(0.965);
    } else {
      // 처음 상태에서는 원래 형태 유지
      this.vel.mult(0.85);
    }

    this.vel.add(this.acc);
    this.vel.limit(5);

    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  display() {
    // 원래 위치와 현재 위치의 흔적
    if (this.disturbed) {
      stroke(140, 180, 240, 35);
      strokeWeight(0.8);

      line(
        this.home.x,
        this.home.y,
        this.pos.x,
        this.pos.y
      );
    }

    noStroke();

    // 복귀하는 입자와 남아 있는 입자의 색상 차이
    if (!this.disturbed) {
      fill(235, 242, 255, 230);
    } else if (this.willReturn) {
      fill(180, 215, 255, 220);
    } else {
      fill(130, 165, 220, 190);
    }

    circle(
      this.pos.x,
      this.pos.y,
      this.size
    );
  }
}

// R 키로 초기화
function keyPressed() {
  if (key === 'r' || key === 'R') {
    initializeParticles();
    background(8, 12, 28);
  }
}
