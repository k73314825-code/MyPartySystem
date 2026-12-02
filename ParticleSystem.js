
class ParticleSystem {
    constructor(position) {
        this.origin = position.copy();
        this.particles = [];
        this.forceMode = "attract";
    }

    addParticle() {
        this.particles.push(new Particle(this.origin));
    }

    run() {
        // 입자 움직이기
        for (let i = this.particles.length - 1; i >= 0; i--) {
            
let p = this.particles[i];

// 마우스 위치를 향하는 힘 계산
let mouse = createVector(mouseX, mouseY);
let direction = p5.Vector.sub(mouse, p.position);

let distance = direction.mag();

if (distance < 250 && distance > 0) {
    direction.normalize();

    if (this.forceMode === "attract") {
        direction.mult(0.08);
    } else {
        direction.mult(-0.08);
    }

    p.applyForce(direction);
}
p.run();


            if (p.isDead()) {
                this.particles.splice(i, 1);
            }
        }

        // 가까운 기억 조각 연결하기
        this.connectParticles();
    }

    connectParticles() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {

                let a = this.particles[i];
                let b = this.particles[j];

                let d = dist(
                    a.position.x,
                    a.position.y,
                    b.position.x,
                    b.position.y
                );

                if (d < 160) {
    let alpha = map(d, 0, 160, 180, 0);

    stroke(220, 205, 180, alpha);
    strokeWeight(1.2);
                    line(
                        a.position.x,
                        a.position.y,
                        b.position.x,
                        b.position.y
                    );
                }
            }
        }
    }
}
