//** Adjust to
class Load {
  //** Pass by ref - Objects and arrays
  //** Pass by value - primitives as int, float, boolean... (NOT objects and arrays)
  constructor(nodePos, angle, nodeID) {
    this.nodeID = nodeID;
    this.posLoad = new p5.Vector(nodePos.x, nodePos.y);

    this.load = buttonRollor_P.ReadValue() * 1000; //** this.load 10 * 1000 = 10.000 N = 10 kN

    this.load_x =0;
    this.load_y = 0;

    this.load_angle = angle;
    this.load_angleStep = 0;
    this.degreeStepSize = 5;

    this.loadLogged = false;

    this.fixPointLoad = new p5.Vector(0, 0);
    this.fixPointLoad.x = this.posLoad.x + cos(this.load_angle) * 100;
    this.fixPointLoad.y = this.posLoad.y - sin(this.load_angle) * 100;

    
    //** Object
    this.buttonRollor_load = new ButtonRollor(
      0, //** pos1x - textPro BR
      0, //** pos1y - textPro BR
      0, //** pos2x - "=" BR
      0, //** pos3x - ciffers BL
      0, //** pos4x - unit BR
      3, //** prefix
      2, //** sufix =
      20, //** buttonWidth =
      40, //** buttonHeight =
      30, //** letterSize =
      "", //** textPro =
      "", //** textMid =
      "", //** textPre =
      10, //** startValue =
      0.1, //** minValue =
      900 //** maxValue =
    );
    
  }

  Update(nodePos) {
    this.posLoad = new p5.Vector(nodePos.x, nodePos.y);

    //************************
    //** Update FixPoint *****
    //************************
    this.fixPointLoad.x = this.posLoad.x + cos(this.load_angle) * 80;
    this.fixPointLoad.y = this.posLoad.y - sin(this.load_angle) * 80;

    //** for use in table
    this.load_x = -this.load*cos(this.load_angle);
    this.load_y = this.load*sin(this.load_angle)

        //** if out of table //**Set to false otherwise sometimes stuck in trueMode
    if (!tables.inLoadTable) {
      this.buttonRollor_load.overlapCiffer = false;
    }
  }
  
  Display() {
    push();
    
    
    //**LoadArrow
    translate(this.posLoad.x, this.posLoad.y);
    rotate(-this.load_angle - PI / 2);

    //** Load **
    fill(0);
    stroke(0);
    strokeWeight(2);
    triangle(0, 15, 0 - 10, 0 + 30, 0 + 10, 0 + 30);

    strokeWeight(5);
    line(0, 30, 0, 60);

    pop();

    //** FixPointSupport
    //this.fixPointLoad.DisplayFixPoint();

    /*
    //** Green ligth when logged 
    if (this.loadLogged) {   
      push();
      fill(0, 255, 0, 150);
      circle(
        this.fixPointLoad.posFixPoint.x,
        this.fixPointLoad.posFixPoint.y,
        15
      );
      pop();
    }
    */
  }
  DisplayFixpoint() {
    push();
    stroke(0);
    circle(this.fixPointLoad.x, this.fixPointLoad.y, 15);

    //** Delete Highrligth RED
    if (button_Load_Delete.state == 1) {
      fill(255, 0, 0, 100);
      noStroke();
      circle(this.fixPointLoad.x, this.fixPointLoad.y, 25);
    }
    pop();
  }
  DisplayLoadValue() {
    if(testLoad) return;
    
    push();
    translate(this.fixPointLoad.x, this.fixPointLoad.y);
    rotate(this.load_angle);

    push();
    rotate(-this.load_angle);
    noStroke();
    textSize(20);
    textAlign(CENTER, CENTER);
    let factor = 1;
    if (this.load_angle > 0) factor = -1;

    text(nf(round(this.load/1000, 2), 0, 2) + " kN", 0, 30*factor);
    pop();

    pop();
   }

  //** called from changeSystem
  AdjustLoad(pos, nodeLoad) {
    if (mouseIsPressed) {
      let angleToMouse = new p5.Vector.sub(pos, nodeLoad.pos);

      this.load_angleStep = radians(
        round(degrees(angleToMouse.heading()) / this.degreeStepSize) *
          this.degreeStepSize
      );

      this.load_angle = -this.load_angleStep;
    }
  }

  //**Display ButtonRollor and Read Value **
  DisplayButtonRollorTable_Load(x, y) {
    //console.log("-oo- load.DisplayButtonRollorTable_Load() line 86");

    push();
    let translatePoint = new p5.Vector(x, y);
    translatePoint.x = x;
    translatePoint.y = y;
    translate(translatePoint.x, translatePoint.y);

    this.graphPosNoScaleTable_load = new p5.Vector.sub(
      mousePosWorld,
      translatePoint
    );

    //**Display ButtonRollor and Read Value
    this.buttonRollor_load.DisplayButonRollor(this.graphPosNoScaleTable_load);
    this.load = this.buttonRollor_load.ReadValue() * 1000;
    pop();
  }

  //** Overlap(Vecor,Vector)
  OverlapFixPoint(fixPoint, pos) {
    let distToFixpoint = dist(pos.x, pos.y, fixPoint.x, fixPoint.y);

    if (distToFixpoint < 15) {
      push();
      fill(100, 100, 100, 100);
      if (distToFixpoint < 10 && !mouseIsPressed)
        circle(fixPoint.x, fixPoint.y, 15);
      pop();
      return true;
    } else return false;
  }

    //** Used in strutAndTie class
  GetLoadElement() {
    if (abs(this.load) < 0.01) return null;

    let node = nodeSystem.nodeArray[this.nodeID];
    let L = 200;

    //** Test if Tie => direction controlled in strutAndTie
    let tie = this.load <= 0;
    
    let endPos = new p5.Vector(
      node.pos.x + cos(this.load_angle) * L,
      node.pos.y - sin(this.load_angle) * L
    );

    return {
      id: "L" + this.nodeID,
      startPos: node.pos.copy(),
      endPos: endPos,
      N: -this.load * 1,
      isLoad: true,
      isTie: tie,
    };
  }
}
