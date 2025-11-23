function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(50); // 어두운 회색 배경

  // 중심 좌표 설정
  let cx = width / 2;
  let cy = height / 2;

  // 망토 (빨간색)
  fill(100, 30, 30);
  noStroke();
  beginShape();
  vertex(cx - 100, cy + 50);
  bezierVertex(cx - 150, cy + 150, cx - 50, cy + 200, cx, cy + 200);
  bezierVertex(cx + 50, cy + 200, cx + 150, cy + 150, cx + 100, cy + 50);
  endShape(CLOSE);

  // 얼굴형
  fill(255, 230, 210); // 살구색
  ellipse(cx, cy, 160, 180);

  // 귀 + 귀걸이
  fill(255, 230, 210);
  ellipse(cx - 80, cy + 10, 30, 50); // 왼쪽 귀
  ellipse(cx + 80, cy + 10, 30, 50); // 오른쪽 귀
  fill(255, 215, 0); // 금색
  circle(cx - 80, cy + 25, 15); // 왼쪽 귀걸이
  circle(cx + 80, cy + 25, 15); // 오른쪽 귀걸이

  // 머리카락 (갈색)
  fill(80, 50, 40);
  arc(cx, cy - 20, 180, 160, PI, 0, CHORD);
  
  // 고양이 귀 같은 머리 장식
  stroke(0);
  strokeWeight(2);
  noFill();
  triangle(cx - 60, cy - 80, cx - 30, cy - 110, cx, cy - 80); // 왼쪽 세모
  triangle(cx, cy - 80, cx + 30, cy - 110, cx + 60, cy - 80); // 오른쪽 세모
  
  // 눈
  noStroke();
  fill(255); // 흰자
  ellipse(cx - 35, cy - 10, 50, 50);
  ellipse(cx + 35, cy - 10, 50, 50);
  fill(60, 30, 10); // 갈색 눈동자
  ellipse(cx - 35, cy - 10, 25, 25);
  ellipse(cx + 35, cy - 10, 25, 25);

  // 코
  stroke(0);
  strokeWeight(2);
  noFill();
  line(cx, cy + 10, cx, cy + 30);
  
  // 입 + 송곳니
  noStroke();
  fill(150, 50, 50); // 입술
  arc(cx, cy + 50, 50, 30, 0, PI);
  fill(255); // 이빨
  triangle(cx - 15, cy + 50, cx - 5, cy + 50, cx - 10, cy + 65);
  triangle(cx + 5, cy + 50, cx + 15, cy + 50, cx + 10, cy + 65);
}