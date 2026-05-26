let c1, c2, c3;
let rc1, rc2, rc3;

function setup() {
  createCanvas(600, 400);
  
  colorMode(RGB); 

  c1 = color(116, 214, 0, 100);
  c2 = color(177, 133, 219, 100);
  c3 = color(230, 100, 69, 100);
  
  rc1 = color(random(255), random(255), random(255), 100);
  rc2 = color(random(255), random(255), random(255), 100);
  rc3 = color(random(255), random(255), random(255), 100);
}

function draw() {
  background(246, 241, 233);

  
  let colorAmt = (sin(millis() * 0.005) + 1) / 2;

  noStroke();
  
  fill(lerpColor(c1, rc1, colorAmt));
  quad(0, 400, 100, 400, 100, 60, 0, 30);
  
  fill(lerpColor(c2, rc2, colorAmt));
  quad(0, 30, 600, 220, 600, 200, 0, 10);
  
  fill(lerpColor(c3, rc3, colorAmt));
  quad(500, 0, 600, 0, 600, 200, 500, 170);
  
  let waveW = sin(frameCount * 0.05) * 30; 
  let waveH = cos(frameCount * 0.05) * 15; 
  

  stroke(0, 0, 0, 200);
  fill(35, 137, 218, 50);
  ellipse(300, 250, 500, 150); 

  fill(116, 204, 244, 100);
  arc(150, 230, 40 + waveW * 0.1, 15 + waveH * 0.1, radians(-15), radians(195));
  arc(150, 230, 60 + waveW * 0.15, 30 + waveH * 0.15, radians(-40), radians(220));
  arc(150, 230, 80 + waveW * 0.2, 45 + waveH * 0.2, radians(-60), radians(240));
  
  arc(320, 280, 100 + waveW * 0.2, 30 + waveH * 0.2, radians(-15), radians(195));
  arc(320, 280, 140 + waveW * 0.3, 45 + waveH * 0.3, radians(-40), radians(220));
  arc(320, 280, 180 + waveW * 0.4, 60 + waveH * 0.4, radians(-60), radians(240));
  
  noStroke();

  
  let t = frameCount * 0.02; 
  
  fill(255, 255, 255, 200); 

  ellipse(40 + sin(t)*15, 320 + cos(t)*15, 18, 18); 
  ellipse(560 + sin(t+1)*20, 50 + cos(t+1.5)*10, 14, 14); 
  ellipse(220 + sin(t+2)*10, 340 + cos(t+2.5)*20, 20, 20);
  ellipse(470 + sin(t+3)*25, 110 + cos(t+3.5)*15, 16, 16); 
  ellipse(140 + sin(t+4)*15, 30 + cos(t+4.5)*25, 12, 12); 
  ellipse(310 + sin(t+5)*20, 390 + cos(t+5.5)*10, 15, 15);
  ellipse(450 + sin(t+6)*10, 350 + cos(t+6.5)*20, 19, 19); 
  ellipse(25 + sin(t+7)*15, 230 + cos(t+7.5)*15, 13, 13); 
  ellipse(590 + sin(t+8)*20, 340 + cos(t+8.5)*25, 11, 11);
  ellipse(425 + sin(t+9)*25, 65 + cos(t+9.5)*10, 17, 17);

  fill(254, 253, 72, 200);
  ellipse(235 + sin(t+10)*15, 125 + cos(t+10.5)*15, 20, 20); 
  ellipse(485 + sin(t+11)*20, 315 + cos(t+11.5)*20, 16, 16); 
  ellipse(95 + sin(t+12)*10, 375 + cos(t+12.5)*25, 14, 14);
  ellipse(575 + sin(t+13)*25, 185 + cos(t+13.5)*10, 18, 18); 
  ellipse(315 + sin(t+14)*15, 45 + cos(t+14.5)*15, 22, 22); 
  ellipse(125 + sin(t+15)*20, 150 + cos(t+15.5)*20, 15, 15);
  ellipse(405 + sin(t+16)*10, 15 + cos(t+16.5)*25, 13, 13); 
  ellipse(55 + sin(t+17)*25, 85 + cos(t+17.5)*10, 19, 19); 
  ellipse(505 + sin(t+18)*15, 55 + cos(t+18.5)*15, 17, 17);
  
  strokeWeight(4);
  stroke(254, 253, 72, 150);
  line(0, 30, 600, 200);
  
  stroke(3, 34, 171, 150);
  line(150, 0, 150, 230);
  line(320, 0, 320, 280);
}
