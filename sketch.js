let upperPoints = [];
let lowerPoints = [];
let gameState = 0; // 0: 準備開始, 1: 遊戲中, 2: 闖關失敗, 3: 遊戲成功
const NUM_POINTS = 5; 

function setup() {
  createCanvas(800, 400);
  generatePath();
}

function generatePath() {
  upperPoints = [];
  lowerPoints = [];
  let startX = 50;
  let endX = width - 50;
  let stepX = (endX - startX) / (NUM_POINTS - 1);

  for (let i = 0; i < NUM_POINTS; i++) {
    let px = startX + i * stepX;
    let py = random(100, height - 150);
    upperPoints.push(createVector(px, py));
    let gap = random(40, 70); 
    lowerPoints.push(createVector(px, py + gap));
  }
}

function draw() {
  background(30); 

  // 繪製路徑
  strokeWeight(3);
  noFill();
  stroke(0, 255, 255); 
  beginShape();
  for (let p of upperPoints) vertex(p.x, p.y);
  endShape();

  stroke(255, 0, 255); 
  beginShape();
  for (let p of lowerPoints) vertex(p.x, p.y);
  endShape();

  let startPoint = createVector(upperPoints[0].x, (upperPoints[0].y + lowerPoints[0].y) / 2);
  let endPoint = createVector(upperPoints[NUM_POINTS - 1].x, (upperPoints[NUM_POINTS - 1].y + lowerPoints[NUM_POINTS - 1].y) / 2);

  // 終點標記
  fill(255, 0, 0);
  noStroke();
  ellipse(endPoint.x, endPoint.y, 20, 20);

  if (gameState === 0) {
    fill(0, 255, 0);
    ellipse(startPoint.x, startPoint.y, 30, 30);
    fill(255);
    textAlign(CENTER);
    text("點擊綠圓點開始", startPoint.x, startPoint.y - 25);
  } else if (gameState === 1) {
    noCursor();
    fill(255, 255, 0);
    ellipse(mouseX, mouseY, 8, 8); 
    checkCollision();
  } else {
    cursor(ARROW);
    textAlign(CENTER, CENTER);
    textSize(32);
    if (gameState === 2) {
      fill(255, 50, 50);
      text("闖關失敗！", width / 2, height / 2);
    } else if (gameState === 3) {
      fill(50, 255, 50);
      text("闖關成功！", width / 2, height / 2);
    }
    textSize(16);
    fill(200);
    text("點擊畫面重新開始", width / 2, height / 2 + 40);
  }
}

function checkCollision() {
  if (mouseX < upperPoints[0].x - 10) { gameState = 2; return; }
  if (mouseX >= upperPoints[NUM_POINTS - 1].x) { gameState = 3; return; }

  for (let i = 0; i < NUM_POINTS - 1; i++) {
    if (mouseX >= upperPoints[i].x && mouseX <= upperPoints[i+1].x) {
      let t = map(mouseX, upperPoints[i].x, upperPoints[i+1].x, 0, 1);
      let currentUpperY = lerp(upperPoints[i].y, upperPoints[i+1].y, t);
      let currentLowerY = lerp(lowerPoints[i].y, lowerPoints[i+1].y, t);
      if (mouseY <= currentUpperY || mouseY >= currentLowerY) {
        gameState = 2; 
      }
      break;
    }
  }
}

function mousePressed() {
  if (gameState === 0) {
    let startPoint = createVector(upperPoints[0].x, (upperPoints[0].y + lowerPoints[0].y) / 2);
    if (dist(mouseX, mouseY, startPoint.x, startPoint.y) < 20) {
      gameState = 1;
    }
  } else if (gameState === 2 || gameState === 3) {
    generatePath();
    gameState = 0; 
  }
}
