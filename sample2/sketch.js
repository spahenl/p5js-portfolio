function setup() {
  createCanvas(600, 400);
  noLoop(); 
}

function draw() {
  background(245, 240, 230);
  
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

  fill(10); 
  stroke(10);
  
  stroke(50); 
  fill(30); 
  ellipse(260, 140, 45, 10);
  ellipse(340, 140, 45, 10);

  
  fill(255);
  ellipse(265, 160, 32, 16);
  ellipse(335, 160, 32, 16);  
  fill(20); 
  ellipse(265, 160, 13, 13);
  ellipse(335, 160, 13, 13);
  
  fill(0)
  stroke(0, 0, 0);
  strokeWeight(3);
  rect(205, 100, 190, 30, 20);
  rect(215, 80, 170, 30, 20);
  rect(225, 60, 150, 30, 20);
  rect(300, 30, 30, 100, 20);
  rect(270, 30, 30, 95, 20);
  rect(240, 40, 30, 90, 20);
  rect(330, 40, 30, 90, 20);
  noFill();
    
  rectMode(CENTER);
  rect(260, 160, 60, 35); 
  rect(340, 160, 60, 35);
  
  line(210, 140, 230, 160); 
  line(370, 160, 390, 140);
  
  arc(300, 160, 40, 15, PI, TWO_PI); 
  
  strokeWeight(2);
  stroke(50);

  fill(235, 200, 180);
  arc(300, 195, 20, 15, HALF_PI - QUARTER_PI, PI); 
  arc(300, 195, 20, 15, 0, HALF_PI + QUARTER_PI); 

  fill(240, 160, 160);
  arc(300, 225, 60, 25, 0, PI);
  line(270, 225, 330, 225);
}