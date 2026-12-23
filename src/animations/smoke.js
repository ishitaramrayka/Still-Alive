class SmokeParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;

        this.age = 0;
        this.lifetime = random(180, 240);
        this.size = random(4, 7);
        this.offset = random(1000);
        this.speed = random(0.7, 1.0);
    }

    update() {
        this.age++;

        this.y -= this.speed;

        // Gentle sideways drift
        this.x += 0.25 +
            (noise(this.offset + this.age * 0.015) - 0.5)
            * 0.8;

        this.size += 0.065;
    }

    display() {
        const progress = this.age / this.lifetime;

        const opacity = sin(progress * PI) * 0.22;

        const ctx = drawingContext;

        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size
        );

        gradient.addColorStop(
            0, `rgba(130, 132, 125, ${opacity})`
        );

        gradient.addColorStop(
            0.5, `rgba(145, 147, 140, ${opacity * 0.5})`
        );

        gradient.addColorStop(
            1, "rgba(145, 147, 140, 0)"
        );

        ctx.save();
        ctx.fillStyle = gradient;

        ctx.fillRect(
            this.x - this.size,
            this.y - this.size,
            this.size * 2,
            this.size * 2
        );

        ctx.restore();
    }

    isFinished() {
        return this.age >= this.lifetime;
    }
}