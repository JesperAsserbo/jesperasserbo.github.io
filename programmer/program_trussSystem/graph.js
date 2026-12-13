//** Not used

class Graph {
  constructor(array) {
    this.posOrigo = new p5.Vector(400, 1300);
    this.fixPointsDiameter = 20;
  }

  Arrow(vector) {
    if (vector.mag() > 0.1) {
      //**Kun tegne pilespids hvis reaktion
      push();
      strokeWeight(4);
      line(0, 0, vector.x / scaleForce, vector.y / scaleForce);
      let end = new p5.Vector(vector.x / scaleForce, vector.y / scaleForce);
      translate(end.x, end.y);
      rotate(vector.heading());
      triangle(0, 0, -20, -8, -20, 8);
      stroke(0);
      fill(0);
      circle(0, 0, 3);
      pop();
    }
  }

  OverlapInsertPoint(pos) {
    this.distToOrigo = dist(this.posOrigo.x, this.posOrigo.y, pos.x, pos.y);

    push();
    noStroke();
    if (this.distToOrigo < this.fixPointsDiameter) {
      fill(100, 100, 100, 100);
      circle(this.posOrigo.x, this.posOrigo.y, this.fixPointsDiameter);
    }
    pop();

    //** logFixpoint only if overlap and mouseIsPressed... Set to false in sketch.MouseRelease();
    if (this.distToOrigo < 1 * this.fixPointsDiameter && mouseIsPressed) {
      if (countLoggedInsertPoints == 0) {
        countLoggedInsertPoints++;
        logFixpointGraphOrigo = true;
      }
      return true;
    }
    if (logFixpointGraphOrigo == false) return;

    push();
    fill(100, 100, 100, 100);
    if (mouseIsPressed) fill(0, 255, 0, 100);
    circle(this.posOrigo.x, this.posOrigo.y, this.fixPointsDiameter);
    pop();
  }

  DisplayAxis(nodeSystem) {
    this.xMax = 0;
    this.yMax = 0;

    this.xMin = Infinity;
    this.yMin = Infinity;

    this.FindMinMaxNode(nodeSystem.nodeArray);

    push(); //** Push coordinateSystem
    circle(this.posOrigo.x, this.posOrigo.y, 20);
    translate(this.posOrigo.x, this.posOrigo.y);

    push();  
    textSize(30);
    stroke(0);
    textAlign(CENTER, CENTER);
    text("X", this.xMax_o + 230, 0);
    text("Y", 0, this.yMax_o + 230);
    textSize(20);
    text("[mm]", this.xMax_o + 270, 0);
    text("[mm]", 40, this.yMax_o + 230);
    stroke(0);
    strokeWeight(4);
    line(-25, 0, this.xMax_o + 200, 0);
    line(0, -25, 0, this.yMax_o + 200);
    pop();

    //**Arrow
    push();
    fill(0);
    translate(200, 0);
    triangle(this.xMax_o, 0, this.xMax_o - 20, 5, this.xMax_o - 20, -5);
    translate(-200, 200);
    triangle(0, this.yMax_o, 5, this.yMax_o - 20, -5, this.yMax_o - 20);
    pop();

    //**Lines
    let rowMax = round(this.yMax_o / 100, 0);
    let colMax = round(this.xMax_o / 100, 0);
    strokeWeight(2);
    stroke(0, 0, 0, 100);

    // noprotect
    for (let row = 1; row <= rowMax + 1; row++) {
      line(-5, 100 * row, this.xMax_o + 160, 100 * row);
      push();
      textSize(22);
      noStroke();
      text(nf((row * scaleGeo) / 100, 0, 3), this.xMax_o + 180, 100 * row + 7);
      pop();
    }

    // noprotect
    for (let col = 1; col <= colMax + 1; col++) {
      line(100 * col, -5, 100 * col, this.yMax_o + 160);
      push();
      translate(100 * col, this.yMax_o + 200);
      textAlign(RIGHT, CENTER);
      rotate(-PI / 2);
      textSize(22);

      noStroke();
      text(nf((col * scaleGeo) / 100, 0, 3), 25, 2);
      pop();
    }

    pop(); //** Pop coordinateSystem
  }
  FindMinMaxNode(array) {
    //**WallCoordinates min/max
    // noprotect
    for (let i = 0; i < array.length; i++) {
      //** Max
      if (array[i].pos.x > this.xMax) this.xMax = array[i].pos.x;
      if (array[i].pos.y > this.yMax) this.yMax = array[i].pos.y;

      //** Min
      if (array[i].pos.x < this.xMin) this.xMin = array[i].pos.x;
      if (array[i].pos.y < this.yMin) this.yMin = array[i].pos.y;
    }

    this.xMax_o = max(this.xMax, 1800) - graph.posOrigo.x;
    this.yMax_o = max(this.yMax, 2250) - graph.posOrigo.y;
  }

  /*
  FindMinMax(array) {
    //this.xMax = 0;
    //this.yMax = 0;

    //**WallCoordinates min/max
    for (let i = 0; i < array.length; i++) {
      //** Max
      if (array[i].endPos.x > this.xMax) this.xMax = array[i].endPos.x;
      if (array[i].startPos.x > this.xMax) this.xMax = array[i].startPos.x;
      if (array[i].endPos.y > this.yMax) this.yMax = array[i].endPos.y;
      if (array[i].startPos.y > this.yMax) this.yMax = array[i].startPos.y;

      //** Min
      if (array[i].endPos.x < this.xMin) this.xMin = array[i].endPos.x;
      if (array[i].startPos.x < this.xMin) this.xMin = array[i].startPos.x;
      if (array[i].endPos.y < this.yMin) this.yMin = array[i].endPos.y;
      if (array[i].startPos.y < this.yMin) this.yMin = array[i].startPos.y;
    }

    this.xMax_o = this.xMax - graph.posOrigo.x;
    this.yMax_o = this.yMax - graph.posOrigo.y;

    //this.xMin_o = this.xMin - graph.posOrigo.x;
    //this.yMin_o = this.yMin - graph.posOrigo.y;
  }
  */

  /*
  MoveInSteps(pos) {
    //**pos.y in multioplum of stepChange
    //let stepChange = 10; //*scaleGeo;
    pos.x = round(pos.x / stepSize) * stepSize;
    pos.y = round(pos.y / stepSize) * stepSize;
    return pos;
  }
  */
}
