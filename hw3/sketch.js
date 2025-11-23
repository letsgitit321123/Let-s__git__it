function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(100, 200, 255); // 하늘색 배경

  let x = width / 2;
  let y = height / 2;

  // 팔 (노란색) - 몸 뒤로
  stroke(255, 255, 0);
  strokeWeight(10);
  line(x - 70, y, x - 110, y + 30);
  line(x + 70, y, x + 110, y + 30);

  // 다리
  stroke(0, 0, 255); // 파란 다리?
  line(x - 20, y + 100, x - 20, y + 130);
  line(x + 20, y + 100, x + 20, y + 130);
  
  // 신발
  noStroke();
  fill(0);
  ellipse(x - 20, y + 135, 30, 15);
  ellipse(x + 20, y + 135, 30, 15);

  // 몸통 (직사각형)
  fill(255, 220, 0); // 노란색
  rectMode(CENTER);
  rect(x, y, 140, 180, 20); // 둥근 모서리

  // 셔츠와 바지
  fill(255); // 흰 셔츠
  rect(x, y + 60, 140, 30);
  fill(100, 50, 0); // 갈색 바지
  rect(x, y + 85, 140, 30);

  // 넥타이
  fill(255, 0, 0);
  triangle(x - 10, y + 50, x + 10, y + 50, x, y + 80);

  // 눈
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(x - 35, y - 30, 60, 60);
  ellipse(x + 35, y - 30, 60, 60);
  
  // 눈동자
  fill(0);
  ellipse(x - 35, y - 30, 25, 25);
  ellipse(x + 35, y - 30, 25, 25);

  // 볼터치
  noStroke();
  fill(255, 150, 100);
  ellipse(x - 70, y - 10, 20, 20);
  ellipse(x + 70, y - 10, 20, 20);

  // 코
  fill(255, 255, 0);
  ellipse(x, y - 10, 15, 25);

  // 입
  noFill();
  stroke(200, 0, 0);
  strokeWeight(3);
  arc(x, y + 20, 80, 40, 0.2, PI - 0.2);
}