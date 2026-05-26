function setup() {
  createCanvas(600, 400);
  background(246,241,233);

  noStroke();
  fill(116,214,0, 100);
  quad(0, 400, 100, 400, 100, 60, 0, 30);
  fill(177,133,219,100)
  quad(0, 30, 600, 220, 600, 200, 0, 10);
  fill(230,100, 69,100)
  quad(500, 0, 600, 0, 600, 200, 500, 170);
  
  stroke(0,0,0,200)
  fill(35,137,218,50);
  ellipse(300, 250, 500, 150);

  fill(116,204,244,100);
  arc(150, 230, 40, 15, radians(-15), radians(195));
  arc(150, 230, 60, 30, radians(-40), radians(220));
  arc(150, 230, 80, 45, radians(-60), radians(240));
  fill(28,163,236,100);
  
  fill(116,204,244,100);
  arc(320, 280, 100, 30, radians(-15), radians(195));
  arc(320, 280, 140, 45, radians(-40), radians(220));
  arc(320, 280, 180, 60, radians(-60), radians(240));
  noStroke();

  fill(255, 255, 255, 200); 
  ellipse(40, 320, 18, 18); 
  ellipse(560, 50, 14, 14); 
  ellipse(220, 340, 20, 20);
  ellipse(470, 110, 16, 16); 
  ellipse(140, 30, 12, 12); 
  ellipse(310, 390, 15, 15);
  ellipse(450, 350, 19, 19); 
  ellipse(25, 230, 13, 13); 
  ellipse(590, 340, 11, 11);
  ellipse(425, 65, 17, 17);

  fill(254,253,72, 200);
  ellipse(235, 125, 20, 20); 
  ellipse(485, 315, 16, 16); 
  ellipse(95, 375, 14, 14);
  ellipse(575, 185, 18, 18); 
  ellipse(315, 45, 22, 22); 
  ellipse(125, 150, 15, 15);
  ellipse(405, 15, 13, 13); 
  ellipse(55, 85, 19, 19); 
  ellipse(505, 55, 17, 17);
  
  strokeWeight(4);
  stroke(254,253,72, 150);
  line(0, 30, 600, 200);
  
  stroke(3,34,171, 150);
  line(150, 0, 150, 230);
  line(320, 0, 320, 280);
}