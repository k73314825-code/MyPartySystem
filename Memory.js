
class Particle {
    constructor(position) {
        // 입자의 초기 움직임
        this.acceleration = createVector(0, 0);
        this.velocity = createVector(
            random(-0.4, 0.4),
            random(-0.4, 0.4)
        );

        this.position = position.copy();

        // 기억 조각의 크기와 수명
        // 기억 조각마다 다른 크기와 선명도
this.size = random(5, 12);
this.maxLifespan = random(150, 255);
this.lifespan = this.maxLifespan;

        // 천천히 떠다니는 움직임
        this.drift = createVector(
            random(-0.01, 0.01),
            random(-0.01, 0.01)
        );
    }

    run() {
        this.update();
        this.display();
    }

    // 외부의 힘을 적용하는 함수
    applyForce(force) {
        this.acceleration.add(force);
    }

    update() {
        this.acceleration.add(this.drift);

        this.velocity.add(this.acceleration);
        this.velocity.limit(1.2);

        this.position.add(this.velocity);

        // 다음 프레임을 위해 가속도 초기화
        this.acceleration.mult(0);

        // 시간이 지날수록 서서히 사라짐
        this.lifespan -= 0.7;
    }

    display() {
    noStroke();

    let currentSize = map(
        this.lifespan,
        0,
        this.maxLifespan,
        2,
        this.size
    );

    fill(220, 205, 180, this.lifespan);

    ellipse(
        this.position.x,
        this.position.y,
        currentSize,
        currentSize
    );
}
    isDead() {
        return this.lifespan < 0;
    }
}
