
let system;

function setup() {
    createCanvas(720, 400);

    system = new ParticleSystem(
        createVector(width / 2, 50)
    );
}

function draw() {
    background(25, 24, 30, 35);

    // 화면 곳곳에서 기억 조각 생성
if (frameCount % 8 === 0) {
    let randomPosition = createVector(
        random(width),
        random(height)
    );

    system.particles.push(new Particle(randomPosition));
}
    system.run();
        // 화면에 조작 방법 표시
    fill(220, 205, 180, 180);
    noStroke();
    textSize(12);
    textAlign(LEFT, TOP);

    text("CLICK : Create Memory", 20, 20);
    text("A : Attract Memories", 20, 40);
    text("R : Scatter Memories", 20, 60);
}

// 마우스를 클릭하면 새로운 기억 생성
function mousePressed() {
    if (
        mouseX >= 0 &&
        mouseX <= width &&
        mouseY >= 0 &&
        mouseY <= height
    ) {
        for (let i = 0; i < 20; i++) {
            system.particles.push(
                new Particle(createVector(mouseX, mouseY))
            );
        }
    }
}
// 키보드로 기억 조각의 움직임 전환
function keyPressed() {
    if (key === 'a' || key === 'A') {
        system.forceMode = "attract";
    }

    if (key === 'r' || key === 'R') {
        system.forceMode = "repel";
    }
}
