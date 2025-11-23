let ghosts = []; // 유령들을 담을 배열

function setup() {
  createCanvas(600, 400);
  
  // 유령 5마리 만들기
  for (let i = 0; i < 5; i++) {
    ghosts.push(new Ghost());
  }
}

function draw() {
  background(40); // 어두운 밤색 배경

  // --- 움직이지 않는 배경 요소 ---
  // 별
  stroke(255); strokeWeight(2);
  point(100, 50); point(500, 80); point(300, 30);
  point(50, 200); point(550, 150);

  // 달
  noStroke(); fill(255, 255, 200);
  arc(550, 60, 80, 80, QUARTER_PI, PI + QUARTER_PI);
  // ---------------------------


  // --- 움직이는 요소 (유령) ---
  // 배열에 있는 모든 유령을 한 마리씩 꺼내서 움직이고 그린다
  for (let g of ghosts) {
    g.move(); // 위로 이동
    g.show(); // 화면에 그리기
  }
  // ------------------------


  // --- 주인공 (뱀파이어) ---
  // 맨 마지막에 그려서 가장 앞에 오게 함
  drawVampire(width / 2, height / 2 + 20);
}

// === 유령 클래스 (스폰지밥의 Bubble 클래스와 같은 원리) ===
class Ghost {
  constructor() {
    this.x = random(50, width - 50);    // 랜덤한 가로 위치
    this.y = random(height, height + 200); // 화면 아래쪽에서 시작
    this.speed = random(0.5, 2);        // 랜덤한 상승 속도
  }

  move() {
    this.y -= this.speed; // Y좌표를 줄여서 위로 이동

    // 화면 위로 완전히 사라지면 다시 바닥으로 보냄
    if (this.y < -100) {
      this.y = height + 100;
      this.x = random(50, width - 50);
    }
  }

  show() {
    push();
    translate(this.x, this.y);
    // 유령 그리기 코드 (기존과 동일)
    fill(200, 200, 220, 200); // 약간 투명한 흰색
    noStroke();
    beginShape();
    vertex(-20, 50); vertex(-20, -20);
    bezierVertex(-20, -50, 20, -50, 20, -20);
    vertex(20, 50);
    endShape();
    rectMode(CENTER); rect(0, 50, 40, 20); 
    
    fill(0); // 눈
    ellipse(-10, -10, 5, 5); ellipse(10, -10, 5, 5);
    pop();
  }
}

// === 뱀파이어 그리기 함수 (기존과 동일, 위치만 고정) ===
function drawVampire(x, y) {
  push();
  translate(x, y);
  // 그림자 효과
  fill(0, 100); noStroke();
  ellipse(0, 140, 180, 30);

  // 망토
  fill(100, 30, 30); rectMode(CENTER);
  rect(0, 120, 160, 150); 
  // 머리 배경
  fill(100, 70, 50); ellipse(0, -60, 160, 100);
  // 얼굴
  fill(255, 230, 210); ellipse(0, 0, 140, 120);
  // 귀걸이
  fill(255, 215, 0); circle(-70, 0, 15); circle(70, 0, 15);
  // 고양이 귀
  noFill(); stroke(0); strokeWeight(2);
  triangle(-50, -55, -20, -55, -35, -85);
  triangle(20, -55, 50, -55, 35, -85);
  // 눈
  noStroke(); fill(255);
  ellipse(-30, -10, 40, 40); ellipse(30, -10, 40, 40);
  fill(60, 30, 10);
  ellipse(-30, -10, 20, 20); ellipse(30, -10, 20, 20);
  // 입
  fill(150, 50, 50); arc(0, 30, 40, 30, 0, PI);
  fill(255);
  triangle(-10, 30, -5, 45, 0, 30); triangle(0, 30, 5, 45, 10, 30);
  pop();
}