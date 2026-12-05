
let snowSystem;
let tree;
let wind;
let fallingSnow = [];

function setup() {
  createCanvas(700, 700);

  // 트리 형태를 끌어당기는 Attractor
  tree = new Attractor();

  // 마우스를 바람으로 사용하는 Repeller
  wind = new Repeller();

  // 눈송이 Particle 관리
  snowSystem = new ParticleSystem();

  // 눈송이 생성
  for (let i = 0; i < 250; i++) {
    snowSystem.addParticle();
  }
    // 배경에 내리는 눈 생성
  for (let i = 0; i < 100; i++) {
    fallingSnow.push({
      x: random(width),
      y: random(height),
      speed: random(0.5, 2),
      size: random(2, 4),
      drift: random(-0.5, 0.5)
    });
  }
}

function draw() {
  background(10, 20, 38);

    // 반짝이는 별
  drawGlowingStar();

  // 크리스마스 트리 장식
  drawOrnaments();

  // 트리의 목표 형태 표시
  tree.display();

  // 눈송이 움직임
  snowSystem.run();
    // 배경 눈 내림
  drawFallingSnow();

  // 마우스 바람 표시
  wind.display();

  // 안내 문구
  fill(220);
  textSize(13);
  text("MOVE YOUR MOUSE TO CREATE WIND", width / 2, 660);
}

// Particle System
class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  addParticle() {
    let target = tree.getTarget();
    this.particles.push(new Particle(target));
  }

  run() {
    for (let p of this.particles) {
      // 트리의 인력
      let attraction = tree.attract(p);
      p.applyForce(attraction);

      // 중력
      let gravity = createVector(0, 0.015);
      p.applyForce(gravity);

      // 마우스 바람의 반발력
      let repulsion = wind.repel(p);
      p.applyForce(repulsion);

      // 약한 공기 저항
      let friction = p.vel.copy();
      friction.mult(-0.015);
      p.applyForce(friction);

      p.update();
      p.display();
    }
  }
}

// Particle
class Particle {
  constructor(target) {
    this.target = target.copy();

    this.pos = createVector(
      random(width),
      random(-height, height)
    );

    this.vel = createVector(
      random(-0.5, 0.5),
      random(-0.5, 0.5)
    );

    this.acc = createVector(0, 0);
    this.size = random(2, 5);
    this.alpha = random(150, 255);
  }

  applyForce(force) {
    this.acc.add(force);
  }

  update() {
    this.vel.add(this.acc);

    // 속도 제한
    this.vel.limit(3);

    this.pos.add(this.vel);
    this.acc.mult(0);

    // 화면 아래로 사라진 눈은 위에서 다시 생성
    if (this.pos.y > height + 10) {
      this.pos.y = random(-50, -10);
      this.pos.x = random(width);
    }
  }

  display() {
    noStroke();
    fill(235, 245, 255, this.alpha);
    circle(this.pos.x, this.pos.y, this.size);
  }
}

// Attractor : 트리 형태로 눈송이를 끌어당김
class Attractor {
  getTarget() {
    // 삼각형 모양의 트리 영역
    let y = random(180, 550);
    let treeWidth = map(y, 180, 550, 15, 190);
    let x = width / 2 + random(-treeWidth, treeWidth);

    return createVector(x, y);
  }

  attract(p) {
    let force = p5.Vector.sub(p.target, p.pos);

    force.mult(0.025);
    force.limit(0.15);

    return force;
  }

  display() {
    // 트리의 중심 형태를 은은하게 표시
    noFill();
    stroke(50, 100, 80, 70);
    strokeWeight(1);

    triangle(
      width / 2, 150,
      width / 2 - 190, 550,
      width / 2 + 190, 550
    );

    // 나무 기둥
    stroke(130, 90, 55);
    strokeWeight(12);
    line(width / 2, 540, width / 2, 590);
  }
}

// Repeller : 마우스 주변에서 눈송이를 밀어냄
class Repeller {
  repel(p) {
    let mouse = createVector(mouseX, mouseY);
    let force = p5.Vector.sub(p.pos, mouse);
    let distToMouse = force.mag();

if (distToMouse < 150 && distToMouse > 0) {
  force.normalize();

  let strength = map(distToMouse, 0, 150, 0.5, 0);
  force.mult(strength);

  return force;
}

    return createVector(0, 0);
  }

  display() {
    noFill();
    stroke(180, 220, 255, 50);
    strokeWeight(1);
    circle(mouseX, mouseY, 150);
  }
}

// 배경에 내리는 눈
function drawFallingSnow() {
  noStroke();

  for (let s of fallingSnow) {
    fill(255, 230);
    circle(s.x, s.y, s.size);

    s.y += s.speed;
    s.x += s.drift + sin(frameCount * 0.02 + s.y) * 0.3;

    if (s.y > height) {
      s.y = -10;
      s.x = random(width);
    }
  }
}

// 크리스마스 트리 장식
function drawOrnaments() {
  let ornaments = [
    [350, 230], [310, 290], [390, 310],
    [280, 370], [350, 390], [420, 400],
    [300, 460], [380, 470], [440, 490],
    [340, 520]
  ];

  for (let i = 0; i < ornaments.length; i++) {
    let x = ornaments[i][0];
    let y = ornaments[i][1];

    noStroke();

    if (i % 2 === 0) {
      fill(255, 65, 75);
    } else {
      fill(255, 205, 75);
    }

    circle(x, y, 11);

    fill(255, 255, 255, 180);
    circle(x - 2, y - 2, 3);
  }
}

// 반짝이는 별
function drawGlowingStar() {
  let glow = map(sin(frameCount * 0.08), -1, 1, 180, 255);

  push();
  translate(width / 2, 105);

  noStroke();
  fill(255, 210, 80, glow * 0.3);
  circle(0, 0, 65);

  fill(255, 225, 120, glow);
  textAlign(CENTER, CENTER);
  textSize(38);
  text("★", 0, 0);

  pop();
}
