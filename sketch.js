let particles = [];

let maxParticles = 100;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(0);
  
  for (let i = 0; i < maxParticles; i++) {  // ← 添加 let
    particles.push(new particle(random(0, width), random(0, height), random(3, 5)));
  }
}

function draw() {
  
  for (let i = 0; i < maxParticles; i++) {  // ← 添加 let
    particles[i].display(20);
    particles[i].update(0.001);
  }
}