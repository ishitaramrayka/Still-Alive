let landscape;
let smokeParticles = [];

function preload() {
    landscape = loadImage(
        "assets/processed/landscape-cream.png"
    );
}

function setup() {
    const canvasWidth = 800;

    const aspectRatio =
        landscape.height / landscape.width;

    const canvasHeight =
        Math.round(canvasWidth * aspectRatio);

    const canvas = createCanvas(
        canvasWidth, canvasHeight
    );

    canvas.parent("artwork");

    pixelDensity(1);
    frameRate(60);
}

function draw() {
    background("#f5f1e8");

    image(landscape, 0, 0, width, height);

    // Approximate position of your painted chimney
    const chimneyX = width * 0.232;
    const chimneyY = height * 0.467;

    // Emit a new smoke particle
    if (frameCount % 4 === 0) {
        smokeParticles.push(
            new SmokeParticle(chimneyX, chimneyY)
        );
    }

    // Update and render existing particles
    for (let particle of smokeParticles) {
        particle.update();
        particle.display();
    }

    // Remove expired particles
    smokeParticles = smokeParticles.filter(
        particle => !particle.isFinished()
    );
}