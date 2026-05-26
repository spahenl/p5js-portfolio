/*********************************************
  1. mouse:
		- 눈동자가 마우스 커서를 바라봄
	2. keyboard:
		- Spacebar를 누르면 안경의 색상이 무작위로 변경됨
		  또한 안경테가 위로 올라갔다가 내려옴
***********************************************/

let glassesColor;
let glassesY = 0;  
let moveAngle = 0; 
let isMoving = false; 

function setup() {
  createCanvas(600, 400);
  glassesColor = color(0); 
}

function draw() {
  background(245, 240, 230);
  
  
  if (isMoving) {
    moveAngle += 0.1; 
    glassesY = -abs(sin(moveAngle)) * 50; 
    
  
    if (moveAngle >= PI) {
      moveAngle = 0;
      glassesY = 0;
      isMoving = false;
    }
  }

  strokeWeight(2);
  stroke(50); 

  fill(210, 210, 215); 
  strokeWeight(1);
  rect(150, 300, 300, 120, 30, 30, 0, 0); 
  rect(230, 280, 140, 35, 5); 
  
  for (let x = 240; x <= 360; x += 10) {
    line(x, 280, x, 300);
  }

  strokeWeight(2);

  fill(245, 210, 190);
  rect(270, 200, 60, 80); 
  ellipse(300, 160, 180, 220);

  fill(30); 
  ellipse(260, 140, 45, 10);
  ellipse(340, 140, 45, 10);
  
  fill(255);
  ellipse(265, 160, 32, 16);
  ellipse(335, 160, 32, 16); 
  

  let eyeX = map(mouseX, 0, width, -4, 4);
  let eyeY = map(mouseY, 0, height, -2, 2);
  fill(20); 
  ellipse(265 + eyeX, 160 + eyeY, 13, 13);
  ellipse(335 + eyeX, 160 + eyeY, 13, 13);
  
  fill(0); stroke(0); strokeWeight(3);
  rect(205, 100, 190, 30, 20);
  rect(215, 80, 170, 30, 20);
  rect(225, 60, 150, 30, 20);
  rect(300, 30, 30, 100, 20);
  rect(270, 30, 30, 95, 20);
  rect(240, 40, 30, 90, 20);
  rect(330, 40, 30, 90, 20);
  
  noFill();
  stroke(glassesColor);
  strokeWeight(3);
  rectMode(CENTER);
  
    for (let i = 0; i < 2; i++) {
    let sideOffset = i * 80; 
      
    rect(260 + sideOffset, 160 + glassesY, 60, 35);
    
    if (i === 0) line(210, 140 + glassesY, 230, 160 + glassesY);
      
    else line(370, 160 + glassesY, 390, 140 + glassesY);        
  }
  
  arc(300, 160 + glassesY, 40, 15, PI, TWO_PI); 
  
  
  strokeWeight(2); stroke(50); fill(235, 200, 180);
  arc(300, 195, 20, 15, HALF_PI - QUARTER_PI, PI); 
  arc(300, 195, 20, 15, 0, HALF_PI + QUARTER_PI); 

  fill(240, 160, 160);
  arc(300, 225, 60, 25, 0, PI);
  line(270, 225, 330, 225);
  
  rectMode(CORNER); 
}


function keyPressed() {
  if (key === ' ') {
    
    glassesColor = color(random(255), random(255), random(255));
    
    
    if (!isMoving) {
      isMoving = true;
      moveAngle = 0; 
    }
  }
}