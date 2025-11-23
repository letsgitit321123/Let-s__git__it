let bubbles = [];

function setup() {
  createCanvas(600, 400);
  // 버블 초기화
  for (let i = 0; i < 20; i++) {
    bubbles.push(new Bubble());
  }
}

function draw() {
  background(135, 206, 250); // 바다색

  // 바닥 (모래) & 해초 그리기
  drawBackgroundElements();

  // 스폰지밥 그리기 함수 호출
  drawSpongebob(width / 2, height / 2 - 20);

  // 버블 애니메이션
  for (let b of bubbles) {
    b.move();
    b.show();
  }
}

function drawBackgroundElements() {
  // 바위/바닥
  noStroke();
  fill(80);
  arc(100, 400, 300, 150, PI, 0);
  arc(500, 400, 250, 120, PI, 0);

  // 해초 (초록색)
  fill(30, 100, 30);
  triangle(150, 400, 170, 300, 190, 400);
  triangle(100, 400, 120, 280, 140, 400);

  // 산호 (보라색)
  fill(150, 100, 200);
  rect(450, 350, 20, 50, 10);
  rect(480, 330, 20, 70, 10);
  rect(510, 340, 20, 60, 10);
}

function drawSpongebob(x, y) {
  push(); // 스타일 저장
  translate(x, y);

  // 팔
  stroke(255, 255, 0);
  strokeWeight(10);
  line(-70, 0, -100, 30);
  line(70, 0, 100, 30);
  // 파란 장갑?
  noStroke();
  fill(50, 100, 255);
  ellipse(-100, 30, 20, 20);
  ellipse(100, 30, 20, 20);

  // 다리
  stroke(0, 0, 255);
  strokeWeight(8);
  line(-20, 90, -20, 130);
  line(20, 90, 20, 130);
  noStroke();
  fill(0);
  ellipse(-20, 135, 30, 15);
  ellipse(20, 135, 30, 15);

  // 몸통
  fill(255, 220, 0); // 노란색
  rectMode(CENTER);
  rect(0, 0, 140, 180, 20);

  // 옷
  fill(255);
  rect(0, 60, 140, 30);
  fill(100, 50, 0);
  rect(0, 85, 140, 30);
  fill(255, 0, 0); // 넥타이
  triangle(-10, 50, 10, 50, 0, 80);

  // 얼굴 디테일
  fill(255); stroke(0); strokeWeight(2);
  ellipse(-35, -30, 60, 60);
  ellipse(35, -30, 60, 60);
  fill(0);
  ellipse(-35, -30, 25, 25);
  ellipse(35, -30, 25, 25);

  noStroke(); fill(255, 150, 100);
  ellipse(-70, -10, 20, 20);
  ellipse(70, -10, 20, 20);
  
  fill(255, 255, 0);
  ellipse(0, -10, 15, 25);

  noFill(); stroke(150, 50, 0); strokeWeight(3);
  arc(0, 20, 80, 40, 0.2, PI - 0.2);
  pop(); // 스타일 복원
}

class Bubble {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(10, 30);
    this.speed = random(1, 3);
  }
  move() {
    this.y -= this.speed;
    if (this.y < -20) {
      this.y = height + 20;
      this.x = random(width);
    }
  }
  show() {
    noFill();
    stroke(255);
    strokeWeight(2);
    circle(this.x, this.y, this.size);
  }
}