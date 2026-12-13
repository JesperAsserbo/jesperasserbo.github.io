class Table {
  constructor() {
    this.countLoggedInsertPoints = 0;

    //** Result
    this.insertPointTabelNode = new p5.Vector(3300, 1300);
    this.insertPointTabelElement = new p5.Vector(2200, 1300);
    this.insertPointTabelSupport = new p5.Vector(2200, 2300);
    this.insertPointTabelLoad = new p5.Vector(3300, 2300);

    this.insertPointNodeLog = false;
    this.insertPointElementLog = false;
    this.insertPointSupportLog = false;
    this.insertPointLoadLog = false;

    //** Support
    this.rowOverlapSupport = undefined;
    this.colOverlapSupport = undefined;
    this.inSupportTable = false;

    //** Load
    this.rowOverlapLoad = undefined;
    this.colOverlapLoad = undefined;
    this.inLoadTable = false;

    //** Element
    this.rowOverlapElement = undefined;
    this.colOverlapelelement = undefined;
    this.inElementTable = false;

    /*
      this.rowOverlapSupport = null;
      this.colOverlapSupport = null;
      this.nodeSupport = null;
      this.support = null;
      */
  }

  //** 1 **
  OverlapInsertPoint(pos) {
    //** Move Table
    //** Called in sketch

    //** LoadTable
    let distInsertPointLoad = dist(
      pos.x,
      pos.y,
      this.insertPointTabelLoad.x,
      this.insertPointTabelLoad.y
    );

    if (distInsertPointLoad < 10) {
      this.OverlapHighligth(this.insertPointTabelLoad);
      if (this.countLoggedInsertPoints == 0) {
        //** LogState => move particle fast
        if (mouseIsPressed) {
          this.insertPointLoadLog = true;
          this.countLoggedInsertPoints++;
        } else {
          this.insertPointLoadLog = false;
        }
      }
    }

    //** SupportTable
    let distInsertPointSupport = dist(
      pos.x,
      pos.y,
      this.insertPointTabelSupport.x,
      this.insertPointTabelSupport.y
    );

    if (distInsertPointSupport < 10) {
      this.OverlapHighligth(this.insertPointTabelSupport);
      if (this.countLoggedInsertPoints == 0) {
        //** LogState => move particle fast
        if (mouseIsPressed) {
          this.insertPointSupportLog = true;
          this.countLoggedInsertPoints++;
        } else {
          this.insertPointSupportLog = false;
        }
      }
    }

    //** ElementTable
    let distInsertPointElement = dist(
      pos.x,
      pos.y,
      this.insertPointTabelElement.x,
      this.insertPointTabelElement.y
    );

    if (distInsertPointElement < 10) {
      this.OverlapHighligth(this.insertPointTabelElement);
      if (this.countLoggedInsertPoints == 0) {
        //** LogState => move particle fast
        if (mouseIsPressed) {
          this.insertPointElementLog = true;
          this.countLoggedInsertPoints++;
        } else {
          this.insertPointElementLog = false;
        }
      }
    }

    //** NodeTable
    let distInsertPointNode = dist(
      pos.x,
      pos.y,
      this.insertPointTabelNode.x,
      this.insertPointTabelNode.y
    );

    if (distInsertPointNode < 10) {
      this.OverlapHighligth(this.insertPointTabelNode);
      if (this.countLoggedInsertPoints == 0) {
        //** LogState => move particle fast
        if (mouseIsPressed) {
          this.insertPointNodeLog = true;
          this.countLoggedInsertPoints++;
        } else {
          this.insertPointNodeLog = false;
        }
      }
    }
  }
  OverlapHighligth(pos) {
    push();
    if (mouseIsPressed) {
      fill(0, 255, 0, 100);
    } else {
      fill(100, 100, 100, 100);
    }
    circle(pos.x, pos.y, 20);
    pop();
  }
  //** 2 **
  MoveTable(pos) {
    this.TableMoveSteps(pos);

    if (this.insertPointLoadLog) {
      this.insertPointTabelLoad.x = pos.x;
      this.insertPointTabelLoad.y = pos.y;
    }
    if (this.insertPointSupportLog) {
      this.insertPointTabelSupport.x = pos.x;
      this.insertPointTabelSupport.y = pos.y;
    }

    if (this.insertPointElementLog) {
      this.insertPointTabelElement.x = pos.x;
      this.insertPointTabelElement.y = pos.y;
    }

    if (this.insertPointNodeLog) {
      this.insertPointTabelNode.x = pos.x;
      this.insertPointTabelNode.y = pos.y;
    }
  }

  //** ELEMENT TABLE **
  DisplayElementTable(pos) {
    //*************************************************
    //************ Tabel Element  ************ START *****
    //*************************************************
    let p = this.insertPointTabelElement;
    let col_0 = 0; //** Node
    let col_1 = 100; //** E
    let col_2 = 250; //** A
    let col_3 = 400; //** L
    let col_4 = 550; //** C = EA/L
    let col_5 = 700; //** angle
    let col_6 = 850; //** Force
    let col_7 = 1000; //** Force

    push();
    circle(p.x, p.y, 20);

    //** Table Background
    noStroke();
    fill(255, 150);
    let w = col_7;
    let h = 100 + 50 * elementSystem.elementArray.length;
    rect(p.x, p.y, w, h); //** Set at metod end
    fill(0);

    //** Headline
    textAlign(LEFT, CENTER);
    textSize(30);
    text("Element", p.x, p.y - 25);

    //** Table Text
    textAlign(CENTER, CENTER);
    textSize(25);
    //text("Element", p.x + 50, p.y + 75);

    textSize(30);
    textAlign(RIGHT);
    text("E  \u22C5" + "10", p.x + col_2 - 30, p.y + 25);
    text("A  \u22C5" + "10", p.x + col_3 - 30, p.y + 25);
    text("L", p.x + col_4 - 15, p.y + 25);
    text("k = EA/L", p.x + col_5 - 15, p.y + 25);
    text("angle", p.x + col_6 - 15, p.y + 25);
    text("Force", p.x + col_7 - 15, p.y + 25);

    textSize(25);
    text("[N/mm  ]", p.x + col_2 - 15, p.y + 75);
    text("[mm  ]", p.x + col_3 - 15, p.y + 75);
    text("[mm]", p.x + col_4 - 15, p.y + 75);
    text("[kN/mm]", p.x + col_5 - 15, p.y + 75);
    text("[degrees]", p.x + col_6 - 15, p.y + 75);
    text("[kN]", p.x + col_7 - 15, p.y + 75);

    textSize(20);
    text("3", p.x + col_2 - 15, p.y + 15);
    text("3", p.x + col_3 - 15, p.y + 15);

    textSize(15);
    text("2", p.x + col_2 - 25, p.y + 65);
    text("2", p.x + col_3 - 25, p.y + 65);
    pop();

    //** Lines
    push();
    stroke(0);
    translate(p.x, p.y);
    let length = elementSystem.elementArray.length;

    //** Horisontal
    line(-5, 0, col_7 + 5, 0);
    line(-5, 100, col_7 + 5, 100);
    line(-5, 100 + length * 50, col_7 + 5, 100 + length * 50);
    //** Vertical
    line(0, -5, 0, 100 + 50 * length + 5);
    line(100, -5, 100, 100 + 50 * length + 5);
    line(250, -5, 250, 100 + 50 * length + 5);
    line(col_3, -5, col_3, 100 + 50 * length + 5);
    line(col_4, -5, col_4, 100 + 50 * length + 5);
    line(col_5, -5, col_5, 100 + 50 * length + 5);
    line(col_6, -5, col_6, 100 + 50 * length + 5);
    line(col_7, -5, col_7, 100 + 50 * length + 5);
    pop();

    textSize(30);
    let pos_y = 145;
    let Rx = 0;
    let Ry = 0;
    let Rx_sum = 0;
    let Ry_sum = 0;
    // noprotect
    for (let i = 0; i < elementSystem.elementArray.length; i++) {
      push();
      textAlign(RIGHT, CENTER);

      let E = elementSystem.elementArray[i].E / 1000;
      let A = elementSystem.elementArray[i].A / 1000;
      let L = int(nf(elementSystem.elementArray[i].elementLength, 0, 0));
      let C = nf(elementSystem.elementArray[i].springStiffness / 1000, 0, 2);
      let angle = nf(elementSystem.elementArray[i].alfa_Degrees, 0, 2);
      //let force = nf(round(elementSystem.elementArray[i].N/1000,2), 0, 2);
      let force = elementSystem.elementArray[i].N / 1000;
      //let def_y = nodeSystem.nodeArray[i].posDef.y;

      // this.elementLength = this.elementVector.mag() * (this.scaleGeo * 10); //**100pix = 1000mm = 1m
      //this.EA = this.E * this.A;
      //this.springStiffness = this.EA / this.elementLength;

      //if (abs(def_x) < 0.01) def_x = 0;
      //if (abs(def_y) < 0.01) def_y = 0;

      //def_x = nf(round(def_x, 1), 0, 1);
      //def_y = nf(round(def_y, 1), 0, 1);

      text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
      text(nf(E, 0, 2), p.x + col_2 - 15, p.y - 15 + pos_y);
      text(nf(A, 0, 2), p.x + col_3 - 15, p.y - 15 + pos_y);
      text(L, p.x + col_4 - 15, p.y - 15 + pos_y);
      text(C, p.x + col_5 - 15, p.y - 15 + pos_y);
      text(angle, p.x + col_6 - 15, p.y - 15 + pos_y);

      if (Number.isNaN(force)) {
        force = nf(0.0, 0, 2);
      } else if (abs(force) < 0.005) {
        force = nf(0.0, 0, 2);
      }

      // fill(0,0,255);
      if (force < 0) fill(255, 0, 0);
      if (force > 0) fill(0, 0, 255);

      //** Mark element with minForce
      if (i == elementSystem.forceMinElement && elementSystem.forceMin < 0 ) {
        push();
        stroke(255,0,0);
        fill(255,0,0,50);
        rect(p.x + col_7 - 140, p.y - 40 + pos_y, 130, 40);
        pop();
      }

      //** Mark element with maxForce
            if (i == elementSystem.forceMaxElement && elementSystem.forceMax > 0) {
        push();
        stroke(0,0,255);
        fill(0,0,255,50);
        rect(p.x + col_7 - 140, p.y - 40 + pos_y, 130, 40);
        pop();
      }

      text(nf(round(force, 2), 0, 2), p.x + col_7 - 15, p.y - 15 + pos_y);


      //text(" \u22C5" + "10",p.x + col_2 - 10, p.y - 15 + pos_y); //** E
      //text(" \u22C5" + "10",p.x + col_3 - 15, p.y - 15 + pos_y); //** A

      pos_y += 50;

      pop();

      //** ButtonRollor
    }
  }
  HighligthElement(pos) {
    let p = this.insertPointTabelElement;

    let col_0 = 0; //** Element
    let col_6 = 990; //** Force

    let length = elementSystem.elementArray.length;

    let top_Y = p.y + 100;
    let bottom_Y = p.y + 100 + length * 50;
    let left_X = p.x + col_0;
    let rigth_X = p.x + col_6;

    let w = rigth_X - left_X;
    let h = bottom_Y - top_Y;
    //rect(left_X, top_Y, w, h);

    this.rowOverlapElement = -1;
    this.colOverlapElement = -1;

    //** Only check below if in table
    if (
      left_X < mousePosWorld.x &&
      mousePosWorld.x < rigth_X &&
      top_Y < mousePosWorld.y &&
      mousePosWorld.y < bottom_Y
    ) {
      this.inElementTable = true; //** set to false at if() end

      //** Find row in table
      let distToTop_Y = dist(p.x, mousePosWorld.y, p.x, top_Y);
      let rowOverlapped = int(distToTop_Y / 50);
      //** console.log("table line 97: " + rowOverlapped);

      //** Find col in table
      let distToLeft_X = dist(mousePosWorld.x, p.y, left_X + 100, p.y);
      let colOverlapped = int(distToLeft_X / 150);

      this.rowOverlapElement = rowOverlapped;
      this.colOverlapElement = colOverlapped;
      //this.nodeSupport = node;
      //this.support = support;

      //console.log(rowOverlapped)
      //** Hihligth node
      if (rowOverlapped >= 0) {
        push();
        fill(0, 255, 0, 100);
        noStroke();
        let x = elementSystem.elementArray[rowOverlapped].centerPos.x;
        let y = elementSystem.elementArray[rowOverlapped].centerPos.y;
        circle(x, y, 40);

        fill(0, 255, 0, 50);
        rect(left_X + 5, top_Y + 5 + this.rowOverlapElement * 50, w - 5, 40);

        pop();
      }
    } else {
      this.inElementTable = false;
      test = false; //** test control buttonRollor overlapCiffer;
    }
  }
  HighligthElementInTable(pos) {
    // noprotect
    for (let element of elementSystem.elementArray) {
      //** OverlapElement return id
      if (element.OverlapElement(pos) >= 0) {
        push();
        translate(
          this.insertPointTabelElement.x,
          this.insertPointTabelElement.y
        );

        noStroke();
        fill(0, 255, 0, 50);
        rect(5, 105 + element.id * 50, 990, 40);

        pop();

        break;
      }
    }
  }
  HighLigthElementInMatrix(pos) {
    elementSystem.OverlapElementCenter(pos);
    if (elementSystem.elementCenterOverlap == null) return;

    let elementID = elementSystem.elementCenterOverlap;

    let insertPoint = matrixSolve_A.insertPoint;
    let startNodeID = elementSystem.elementArray[elementID].startNode.ID;
    let endNodeID = elementSystem.elementArray[elementID].endNode.ID;

    //** start
    let x1 = insertPoint.x - 95 + startNodeID * 200;
    let y1 = insertPoint.y - 15 + startNodeID * 50;

    //** end
    let x2 = insertPoint.x - 95 + endNodeID * 200;
    let y2 = insertPoint.y - 15 + endNodeID * 50;

    //** Highligt in Matrix
    push();
    noStroke();
    fill(0, 255, 0, 75);
    rect(x1, y1, 190, 40);
    rect(x2, y2, 190, 40);
    rect(x2, y1, 190, 40);
    rect(x1, y2, 190, 40);
    pop();
  }
  DisplayButtonRollorInTable_Element(pos) {
    //** this.rowOverlapElement calculated in this.HighligthElement();
    //** this.colOverlapElement calculated in this.HighligthElement();
    push();
    let p = this.insertPointTabelElement;

    //*******************************
    //*********   E    *************
    //*******************************

    //** ButtonRollor
    if (this.colOverlapElement == 0) {
      push();

      let translatePoint_E = new p5.Vector();
      translatePoint_E.x = p.x + 255 - 17.5;
      translatePoint_E.y = p.y + 145 + this.rowOverlapElement * 50;

      //** Translate
      translate(translatePoint_E.x, translatePoint_E.y);

      elementSystem.elementArray[
        this.rowOverlapElement
      ].graphPosNoScaleTable_E = new p5.Vector.sub(
        mousePosWorld,
        translatePoint_E
      );

      //** Show buttonRoller if mouseY is in cell
      let test = pos.y - translatePoint_E.y;
      if (test > -40 && test <= -4) {
        noStroke();
        fill(255, 255, 255);
        rect(-115, -40, 120, 40);

        fill(0);
        //** Display buttonRollor and ReadValue
        let posToDisplayButtonRollor =
          elementSystem.elementArray[this.rowOverlapElement]
            .graphPosNoScaleTable_E;

        elementSystem.elementArray[
          this.rowOverlapElement
        ].buttonRollor_E.DisplayButonRollor(posToDisplayButtonRollor);

        elementSystem.elementArray[this.rowOverlapElement].E =
          elementSystem.elementArray[
            this.rowOverlapElement
          ].buttonRollor_E.ReadValue() * 1000;
      }
      pop();
    }

    //*******************************
    //*********   A     *************
    //*******************************

    if (this.colOverlapElement == 1) {
      push();

      let translatePoint_A = new p5.Vector();
      translatePoint_A.x = p.x + 255 + 150 - 17.5;
      translatePoint_A.y = p.y + 145 + this.rowOverlapElement * 50;

      //** Translate
      translate(translatePoint_A.x, translatePoint_A.y);

      elementSystem.elementArray[
        this.rowOverlapElement
      ].graphPosNoScaleTable_A = new p5.Vector.sub(
        mousePosWorld,
        translatePoint_A
      );

      //** Show buttonRoller if mouseY is in cell
      let test = pos.y - translatePoint_A.y;
      if (test > -40 && test <= -4) {
        noStroke();
        fill(255, 255, 255);
        rect(-115, -40, 120, 40);

        fill(0);
        //** Display buttonRollor and ReadValue
        let posToDisplayButtonRollor =
          elementSystem.elementArray[this.rowOverlapElement]
            .graphPosNoScaleTable_A;

        elementSystem.elementArray[
          this.rowOverlapElement
        ].buttonRollor_A.DisplayButonRollor(posToDisplayButtonRollor);

        elementSystem.elementArray[this.rowOverlapElement].A =
          elementSystem.elementArray[
            this.rowOverlapElement
          ].buttonRollor_A.ReadValue() * 1000;
      }
      pop();
    }
  }

  //** NODE TABLE **
  DisplayNodeTable(pos) {
    //*************************************************
    //************ Tabel Node  ************ START *****
    //*************************************************
    let p = this.insertPointTabelNode;
    let col_0 = 0; //** Node
    let col_1 = 100; //** x
    let col_2 = 250; //** y
    let col_3 = 400; //** Def_x
    let col_4 = 550; //** Def_y
    let col_5 = 700; //** Def_sum
    //let col_6 = 850; //** Def_angle

    push();
    circle(p.x, p.y, 20);

    //** Table Background
    noStroke();
    fill(255, 150);
    let w = col_5;
    let h = 100 + 50 * nodeSystem.nodeArray.length;
    rect(p.x, p.y, w, h); //** Set at metod end
    fill(0);

    //** Headline
    textAlign(LEFT, CENTER);
    textSize(30);
    text("Node", p.x, p.y - 25);

    //** Table Text
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Node", p.x + 50, p.y + 25);

    textAlign(RIGHT);
    text("X", p.x + col_2 - 15, p.y + 25);
    text("Y", p.x + col_3 - 15, p.y + 25);
    text("Def X", p.x + col_4 - 15, p.y + 25);
    text("Def Y", p.x + col_5 - 15, p.y + 25);
    //text("Def angle", p.x + col_6 - 15, p.y + 25);

    textSize(25);
    text("[mm]", p.x + col_2 - 15, p.y + 75);
    text("[mm]", p.x + col_3 - 15, p.y + 75);
    text("[mm]", p.x + col_4 - 15, p.y + 75);
    text("[mm]", p.x + col_5 - 15, p.y + 75);
    //text("[degrees]", p.x + col_6 - 15, p.y + 75);
    pop();

    //** Lines
    push();
    stroke(0);
    translate(p.x, p.y);
    let length = nodeSystem.nodeArray.length;

    //** Horisontal
    line(-5, 0, col_5 + 5, 0);
    line(-5, 100, col_5 + 5, 100);
    line(-5, 100 + length * 50, col_5 + 5, 100 + length * 50);
    //** Vertical
    line(0, -5, 0, 100 + 50 * length + 5);
    line(100, -5, 100, 100 + 50 * length + 5);
    line(250, -5, 250, 100 + 50 * length + 5);
    line(col_3, -5, col_3, 100 + 50 * length + 5);
    line(col_4, -5, col_4, 100 + 50 * length + 5);
    line(col_5, -5, col_5, 100 + 50 * length + 5);
    //line(col_6, -5, col_6, 100 + 50 * length + 5);
    pop();

    textSize(30);
    let pos_y = 145;
    let Rx = 0;
    let Ry = 0;
    let Rx_sum = 0;
    let Ry_sum = 0;
    // noprotect
    for (let i = 0; i < nodeSystem.nodeArray.length; i++) {
      push();
      textAlign(RIGHT, CENTER);

      let o_x = graph.posOrigo.x;
      let o_y = graph.posOrigo.y;

      let x = ((nodeSystem.nodeArray[i].pos.x - o_x) * scaleGeo) / 10 / 1000;
      let y = ((nodeSystem.nodeArray[i].pos.y - o_y) * scaleGeo) / 10 / 1000;
      let def_x = nodeSystem.nodeArray[i].posDef.x;
      let def_y = nodeSystem.nodeArray[i].posDef.y;

      if (abs(def_x) < 0.01) def_x = 0;
      if (abs(def_y) < 0.01) def_y = 0;

      def_x = nf(round(def_x, 1), 0, 1);
      def_y = nf(round(def_y, 1), 0, 1);

      if (abs(def_x) > 100000 || abs(def_y) > 100000) {
        def_x = "---";
        def_y = "---";
      }

      text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
      text(nf(x, 0, 3), p.x + col_2 - 15, p.y - 15 + pos_y);
      text(nf(y, 0, 3), p.x + col_3 - 15, p.y - 15 + pos_y);
      text(def_x, p.x + col_4 - 15, p.y - 15 + pos_y);
      text(def_y, p.x + col_5 - 15, p.y - 15 + pos_y);

      pos_y += 50;

      pop();
    }
  }
  HighligthNode(pos) {
    let p = this.insertPointTabelNode;

    let col_0 = 0; //** Element
    let col_6 = 850; //** Force

    let length = nodeSystem.nodeArray.length;

    let top_Y = p.y + 100;
    let bottom_Y = p.y + 100 + length * 50;
    let left_X = p.x + col_0;
    let rigth_X = p.x + col_6;

    let w = rigth_X - left_X;
    let h = bottom_Y - top_Y;
    //rect(left_X, top_Y, w, h);

    this.rowOverlapNode = -1;
    this.colOverlapNode = -1;

    //** Only check below if in table
    if (
      left_X < mousePosWorld.x &&
      mousePosWorld.x < rigth_X &&
      top_Y < mousePosWorld.y &&
      mousePosWorld.y < bottom_Y
    ) {
      this.inNodeTable = true; //** set to false at if() end

      //** Find row in table
      let distToTop_Y = dist(p.x, mousePosWorld.y, p.x, top_Y);
      let rowOverlapped = int(distToTop_Y / 50);
      //** console.log("table line 97: " + rowOverlapped);

      //** Find col in table
      let distToLeft_X = dist(mousePosWorld.x, p.y, left_X + 100, p.y);
      let colOverlapped = int(distToLeft_X / 150);

      this.rowOverlapNode = rowOverlapped;
      this.colOverlapNode = colOverlapped;
      //this.nodeSupport = node;
      //this.support = support;

      //console.log(rowOverlapped)
      //** Hihligth node
      if (rowOverlapped >= 0) {
        push();
        fill(0, 255, 0, 100);
        noStroke();
        let x = nodeSystem.nodeArray[rowOverlapped].pos.x;
        let y = nodeSystem.nodeArray[rowOverlapped].pos.y;
        circle(x, y, 40);

        fill(0, 255, 0, 50);
        rect(left_X + 5, top_Y + 5 + this.rowOverlapNode * 50, w - 5, 40);

        pop();
      }
    } else {
      this.inNodeTable = false;
      test = false; //** test control buttonRollor overlapCiffer;
    }
  }
  HighligthNodeInTable(pos) {
    if (nodeSystem.overlapNodeID == null) return;

    let p = this.insertPointTabelNode;

    let col_0 = 0; //** Node
    let col_5 = 700; //** Def_angle
    push();
    translate(p.x, p.y);
    let x = 0;
    let y = 100 + nodeSystem.overlapNodeID * 50;
    noStroke();
    fill(0, 255, 0, 50);
    rect(x + 5, y + 5, col_5, 40);
    pop();
  }

  //** SUPPORT TABLE **
  DisplaySupportTable(pos) {
    //*************************************************
    //************ Tabel Support  ************ START ***
    //*************************************************
    let p = this.insertPointTabelSupport;
    let col_0 = 0; //** Node
    let col_1 = 100; //** C
    let col_2 = 250; //** C_angle
    let col_3 = 400; //** Rx
    let col_4 = 550; //** Ry
    let col_5 = 700; //** Reaction
    let col_6 = 850;

    push();
    circle(p.x, p.y, 20);

    //** Table Background
    noStroke();
    fill(255, 150);
    let w = col_6;
    let h = 100 + 50 * nodeSystem.supportsInTotal;
    rect(p.x, p.y, w, h); //** Set at metod end
    fill(0);

    //** Headline
    textAlign(LEFT, CENTER);
    textSize(30);
    text("Support", p.x, p.y - 25);

    //** Table Text
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Node", p.x + 50, p.y + 25);

    textAlign(RIGHT);
    text("C", p.x + col_2 - 15, p.y + 25);
    text("Angle", p.x + col_3 - 15, p.y + 25);
    text("Rx", p.x + col_4 - 15, p.y + 25);
    text("Ry", p.x + col_5 - 15, p.y + 25);
    text("R", p.x + col_6 - 15, p.y + 25);

    textSize(25);
    text("[kN/mm]", p.x + col_2 - 15, p.y + 75);
    text("[degrees]", p.x + col_3 - 15, p.y + 75);
    text("[kN]", p.x + col_4 - 15, p.y + 75);
    text("[kN]", p.x + col_5 - 15, p.y + 75);
    text("[kN]", p.x + col_6 - 15, p.y + 75);
    pop();

    //** Lines
    push();
    stroke(0);
    translate(p.x, p.y);
    let length = nodeSystem.supportsInTotal;

    //** Horisontal
    line(-5, 0, col_6 + 5, 0);
    line(-5, 100, col_6 + 5, 100);
    line(-5, 100 + length * 50, col_6 + 5, 100 + length * 50);
    //** Vertical
    line(0, -5, 0, 100 + 50 * length + 5);
    line(100, -5, 100, 100 + 50 * length + 5);
    line(250, -5, 250, 100 + 50 * length + 5);
    line(col_3, -5, col_3, 100 + 50 * length + 5);
    line(col_4, -5, col_4, 100 + 50 * length + 5);
    line(col_5, -5, col_5, 100 + 50 * length + 5);
    line(col_6, -5, col_6, 100 + 50 * length + 5);
    pop();

    textSize(30);
    let pos_y = 145;
    let Rx = 0;
    let Ry = 0;
    let Rx_sum = 0;
    let Ry_sum = 0;
    // noprotect
    for (let i = 0; i < nodeSystem.nodeArray.length; i++) {
      push();
      textAlign(RIGHT, CENTER);
      //** new Support(nodeNumber.pos, angle, nodeNumber.ID)

      if (nodeSystem.nodeArray[i].nodeSupportArray.length == 2) {
        let C_0 = nf(
          nodeSystem.nodeArray[i].nodeSupportArray[0].C / 1000,
          0,
          2
        );
        let angle_0 = nf(
          degrees(nodeSystem.nodeArray[i].nodeSupportArray[0].C_angle),
          0,
          1
        );
        Rx = nodeSystem.nodeArray[i].nodeSupportArray[0].Rx;
        Ry = nodeSystem.nodeArray[i].nodeSupportArray[0].Ry;
        if (abs(Rx) < 0.01) Rx = 0;
        if (abs(Ry) < 0.01) Ry = 0;
        Rx_sum += Rx;
        Ry_sum += Ry;

        let reaction_0 = nodeSystem.nodeArray[i].nodeSupportArray[0].R;
        if (abs(reaction_0) < 0.01) reaction_0 = 0;

        text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
        text(C_0, p.x + col_2 - 15, p.y - 15 + pos_y);
        text(angle_0, p.x + col_3 - 15, p.y - 15 + pos_y);
        text(nf(round(Rx, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
        text(nf(round(Ry, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);
        text(
          nf(round(reaction_0, 2), 0, 2),
          p.x + col_6 - 15,
          p.y - 15 + pos_y
        );

        //** supportIcon
        let x_0 = p.x + col_1 - 85;
        let y_0 = p.y - 15 + pos_y;
        this.DisplaySupportIcon(x_0, y_0, radians(angle_0));

        pos_y += 50;

        let C_1 = nf(
          nodeSystem.nodeArray[i].nodeSupportArray[1].C / 1000,
          0,
          2
        );
        let angle_1 = nf(
          degrees(nodeSystem.nodeArray[i].nodeSupportArray[1].C_angle),
          0,
          1
        );
        Rx = nodeSystem.nodeArray[i].nodeSupportArray[1].Rx;
        Ry = nodeSystem.nodeArray[i].nodeSupportArray[1].Ry;
        if (abs(Rx) < 0.01) Rx = 0;
        if (abs(Ry) < 0.01) Ry = 0;
        Rx_sum += Rx;
        Ry_sum += Ry;

        let reaction_1 = nodeSystem.nodeArray[i].nodeSupportArray[1].R;
        if (abs(reaction_1) < 0.01) reaction_1 = 0;

        text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
        text(C_1, p.x + col_2 - 15, p.y - 15 + pos_y);
        text(angle_1, p.x + col_3 - 15, p.y - 15 + pos_y);
        text(nf(round(Rx, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
        text(nf(round(Ry, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);
        text(
          nf(round(reaction_1, 2), 0, 2),
          p.x + col_6 - 15,
          p.y - 15 + pos_y
        );

        //** supportIcon
        let x_1 = p.x + col_1 - 85;
        let y_1 = p.y - 15 + pos_y;
        this.DisplaySupportIcon(x_1, y_1, radians(angle_1));

        pos_y += 50;
      } else if (nodeSystem.nodeArray[i].nodeSupportArray.length == 1) {
        let C_0 = nf(
          nodeSystem.nodeArray[i].nodeSupportArray[0].C / 1000,
          0,
          2
        );
        let angle_0 = nf(
          degrees(nodeSystem.nodeArray[i].nodeSupportArray[0].C_angle),
          0,
          1
        );

        Rx = nodeSystem.nodeArray[i].nodeSupportArray[0].Rx;
        Ry = nodeSystem.nodeArray[i].nodeSupportArray[0].Ry;
        if (abs(Rx) < 0.01) Rx = 0;
        if (abs(Ry) < 0.01) Ry = 0;
        Rx_sum += Rx;
        Ry_sum += Ry;

        let reaction_0 = nodeSystem.nodeArray[i].nodeSupportArray[0].R;
        if (abs(reaction_0) < 0.01) reaction_0 = 0;

        text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
        text(C_0, p.x + col_2 - 15, p.y - 15 + pos_y);
        text(angle_0, p.x + col_3 - 15, p.y - 15 + pos_y);
        text(nf(round(Rx, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
        text(nf(round(Ry, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);
        text(
          nf(round(reaction_0, 2), 0, 2),
          p.x + col_6 - 15,
          p.y - 15 + pos_y
        );

        //** supportIcon
        let x = p.x + col_1 - 85;
        let y = p.y - 15 + pos_y;
        this.DisplaySupportIcon(x, y, radians(angle_0));

        pos_y += 50;
      }
      pop();
    }

    //** Rx_sum & Ry_sum
    push();
    textAlign(RIGHT, CENTER);
    if (abs(Rx_sum) < 0.01) Rx_sum = 0;
    if (abs(Ry_sum) < 0.01) Ry_sum = 0;
    text(nf(round(Rx_sum, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
    text(nf(round(Ry_sum, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);
    nodeSystem.supportsInTotal;
    pop();
  }
  HighligthSupport(pos) {
    let p = this.insertPointTabelSupport;

    let col_0 = 0; //** Element
    let col_6 = 850; //** Force

    let length = nodeSystem.supportsInTotal;

    let top_Y = p.y + 100;
    let bottom_Y = p.y + 100 + length * 50;
    let left_X = p.x + col_0;
    let rigth_X = p.x + col_6;

    let w = rigth_X - left_X;
    let h = bottom_Y - top_Y;
    //rect(left_X, top_Y, w, h);

    this.rowOverlapSupport = -1;
    this.colOverlapSupport = -1;

    //** Only check below if in table
    if (
      left_X < mousePosWorld.x &&
      mousePosWorld.x < rigth_X &&
      top_Y < mousePosWorld.y &&
      mousePosWorld.y < bottom_Y
    ) {
      //*******
      this.inSupportTable = true; //** set to false at if() end

      //** Find row in table
      let distToTop_Y = dist(p.x, mousePosWorld.y, p.x, top_Y);
      let rowOverlapped = int(distToTop_Y / 50);
      //** console.log("table line 97: " + rowOverlapped);

      //** Find col in table
      let distToLeft_X = dist(mousePosWorld.x, p.y, left_X + 100, p.y);
      let colOverlapped = int(distToLeft_X / 150);

      //** Find node and support
      //** covnert row to node and supportNumber
      let testValue = rowOverlapped;
      let node = null;
      let support = null;

      // noprotect
      for (let i = 0; i < nodeSystem.nodeArray.length; i++) {
        let supportsInNode = nodeSystem.nodeArray[i].supportExist
          ? nodeSystem.nodeArray[i].nodeSupportArray.length
          : 0;

        testValue -= supportsInNode;

        if (testValue < 0) {
          node = i;
          support = supportsInNode + testValue;
          break;
        }
      }

      this.rowOverlapSupport = rowOverlapped;
      this.colOverlapSupport = colOverlapped;
      this.nodeSupport = node;
      this.support = support;

      //console.log(rowOverlapped)
      //** Hihligth node
      //** Hihligth node
      if (colOverlapped >= 0) {
        push();
        fill(0, 255, 0, 100);
        noStroke();
        let x =
          nodeSystem.nodeArray[node].nodeSupportArray[support].fixPointSupport
            .x;
        let y =
          nodeSystem.nodeArray[node].nodeSupportArray[support].fixPointSupport
            .y;
        circle(x, y, 40);

        fill(0, 255, 0, 50);
        rect(left_X + 5, top_Y + 5 + this.rowOverlapSupport * 50, w - 5, 40);
        pop();
      }
    } else {
      this.inSupportTable = false;
      test = false; //** test control buttonRollor overlapCiffer;
    }
  }
  HighligthSupportInTable(pos) {
    if (nodeSystem.supportsInTotal == 0) return;

    let node;
    let supportNumber;

    // Hover takes priority
    if (nodeSystem.supportNodeOverlap != null) {
      node = nodeSystem.supportNodeOverlap; // Node currently hovered
      supportNumber = nodeSystem.supportNumber;
    }
    // Otherwise use logged support
    else if (supportNodeLogged != null && supportNumberLogged != null) {
      node = supportNodeLogged;
      supportNumber = supportNumberLogged;
    } else {
      return;
    }

    let p = this.insertPointTabelSupport;

    let countSupports = 0;
    // if(countSupports == 0) return;

    // Count supports in previous nodes
    // noprotect
    for (let i = 0; i < node; i++) {
      countSupports += nodeSystem.nodeArray[i].nodeSupportArray.length;
    }

    countSupports += supportNumber;

    push();

    //** highligth supportFixPoint

    /*
    if(nodeSystem.nodeArray[node].supportExist)
    {  let x = nodeSystem.nodeArray[node].nodeSupportArray[supportNumber].fixPointSupport.x;
  let y = nodeSystem.nodeArray[node].nodeSupportArray[supportNumber].fixPointSupport.y;
    noStroke();
    fill(0,255,0,100);
  circle(x,y,20)}
  */

    translate(p.x, p.y);
    //console.log("table line 1024 xxxxxxx")
    let y1 = 100 + countSupports * 50;
    noStroke();
    fill(0, 255, 0, 50);
    rect(5, y1 + 5, 840, 40);

    pop();
  }
  DisplayButtonRollorInTable_Support(pos) {
    push();
    let p = this.insertPointTabelSupport;

    //** Hihligth node
    if (this.colOverlapSupport == 0) {
      push();

      let translatePoint_C = new p5.Vector();
      translatePoint_C.x = p.x + 255 - 17.5;
      translatePoint_C.y = p.y + 145 + this.rowOverlapSupport * 50;

      //** Translate
      translate(translatePoint_C.x, translatePoint_C.y);

      nodeSystem.nodeArray[this.nodeSupport].nodeSupportArray[
        this.support
      ].graphPosNoScaleTable_C = new p5.Vector.sub(
        mousePosWorld,
        translatePoint_C
      );

      //** Show buttonRoller if mouseY is in cell
      let test = pos.y - translatePoint_C.y;
      if (test > -40 && test <= -4) {
        noStroke();
        fill(255, 255, 255);
        rect(-115, -40, 120, 40);

        fill(0);
        //** Display buttonRollor and ReadValue
        let posToDisplayButtonRollor =
          nodeSystem.nodeArray[this.nodeSupport].nodeSupportArray[this.support]
            .graphPosNoScaleTable_C;

        nodeSystem.nodeArray[this.nodeSupport].nodeSupportArray[
          this.support
        ].buttonRollor_C.DisplayButonRollor(posToDisplayButtonRollor);

        nodeSystem.nodeArray[this.nodeSupport].nodeSupportArray[
          this.support
        ].C =
          nodeSystem.nodeArray[this.nodeSupport].nodeSupportArray[
            this.support
          ].buttonRollor_C.ReadValue() * 1000;
      }
      pop();
    }
  }
  DisplaySupportIcon(posX, posY, angle) {
    push();

    translate(posX, posY);
    scale(0.5);

    //** Rotate around center of bounding box
    translate(26, -10);
    rotate(angle);
    translate(-26, 10);

    //** Support
    fill(255);
    stroke(0);
    strokeWeight(2);

    translate(0, -10);

    triangle(30, 0, 45, -15, 45, 15);
    line(10, 0, 0, 0);
    line(10, 0, 12.5, 10);
    line(12.5, 10, 17.5, -10);
    line(17.5, -10, 20, 0);
    line(20, 0, 30, 0);

    fill(0);
    circle(0, 0, 4);
    circle(30, 0, 4);

    //** Wheels
    circle(48, -7, 6);
    circle(48, 7, 6);

    //** Ground
    line(52, -16, 52, 16);

    pop();
  }

  //** LOAD TABLE **
  DisplayLoadTable(pos) {
    //*************************************************
    //************ Tabel Load  ************ START ***
    //*************************************************
    let p = this.insertPointTabelLoad;
    let col_0 = 0; //** Node
    let col_1 = 100; //** P
    let col_2 = 250; //** P_angle
    let col_3 = 400; //** Px
    let col_4 = 550; //** Py
    let col_5 = 700;

    push();
    circle(p.x, p.y, 20);

    //** Table Background
    noStroke();
    fill(255, 150);
    let w = col_5;
    let h = 100 + 50 * nodeSystem.loadsInTotal;
    rect(p.x, p.y, w, h); //** Set at metod end
    fill(0);

    //** Headline
    textAlign(LEFT, CENTER);
    textSize(30);
    text("Load", p.x, p.y - 25);

    //** Table Text
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Node", p.x + 50, p.y + 25);

    textAlign(RIGHT);
    text("P", p.x + col_2 - 15, p.y + 25);
    text("Angle", p.x + col_3 - 15, p.y + 25);
    text("Px", p.x + col_4 - 15, p.y + 25);
    text("Py", p.x + col_5 - 15, p.y + 25);
    //text("R", p.x + col_6 - 15, p.y + 25);

    textSize(25);
    text("[kN]", p.x + col_2 - 15, p.y + 75);
    text("[degrees]", p.x + col_3 - 15, p.y + 75);
    text("[kN]", p.x + col_4 - 15, p.y + 75);
    text("[kN]", p.x + col_5 - 15, p.y + 75);
    //text("[kN]", p.x + col_6 - 15, p.y + 75);
    pop();

    //** Lines
    push();
    stroke(0);
    translate(p.x, p.y);
    let length = nodeSystem.loadsInTotal;

    //** Horisontal
    line(-5, 0, col_5 + 5, 0);
    line(-5, 100, col_5 + 5, 100);
    line(-5, 100 + length * 50, col_5 + 5, 100 + length * 50);
    //** Vertical
    line(0, -5, 0, 100 + 50 * length + 5);
    line(100, -5, 100, 100 + 50 * length + 5);
    line(250, -5, 250, 100 + 50 * length + 5);
    line(col_3, -5, col_3, 100 + 50 * length + 5);
    line(col_4, -5, col_4, 100 + 50 * length + 5);
    line(col_5, -5, col_5, 100 + 50 * length + 5);
    //line(col_6, -5, col_6, 100 + 50 * length + 5);
    pop();

    textSize(30);
    let pos_y = 145;
    let Px = 0;
    let Py = 0;
    let Px_sum = 0;
    let Py_sum = 0;
    // noprotect
    for (let i = 0; i < nodeSystem.nodeArray.length; i++) {
      push();
      textAlign(RIGHT, CENTER);
      //** new Support(nodeNumber.pos, angle, nodeNumber.ID)

      if (nodeSystem.nodeArray[i].nodeLoadArray.length == 2) {
        let P_0 = nf(
          nodeSystem.nodeArray[i].nodeLoadArray[0].load / 1000,
          0,
          2
        );

        let angle_0 = nf(
          degrees(nodeSystem.nodeArray[i].nodeLoadArray[0].load_angle),
          0,
          1
        );
        Px = nodeSystem.nodeArray[i].nodeLoadArray[0].load_x;
        Py = nodeSystem.nodeArray[i].nodeLoadArray[0].load_y;
        if (abs(Px) < 0.01) Px = 0;
        if (abs(Py) < 0.01) Py = 0;
        Px_sum += Px;
        Py_sum += Py;

        text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
        text(nf(abs(P_0), 0, 2), p.x + col_2 - 15, p.y - 15 + pos_y);

        text(angle_0, p.x + col_3 - 15, p.y - 15 + pos_y);
        text(nf(round(Px / 1000, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
        text(nf(round(Py / 1000, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);

        //** LoadIcon
        let x_0 = p.x + col_1 - 85;
        let y_0 = p.y - 15 + pos_y;
        this.DisplayLoadIcon(x_0, y_0, radians(angle_0));

        pos_y += 50;

        let P_1 = nf(
          nodeSystem.nodeArray[i].nodeLoadArray[1].load / 1000,
          0,
          2
        );

        let angle_1 = nf(
          degrees(nodeSystem.nodeArray[i].nodeLoadArray[1].load_angle),
          0,
          1
        );
        Px = nodeSystem.nodeArray[i].nodeLoadArray[1].load_x;
        Py = nodeSystem.nodeArray[i].nodeLoadArray[1].load_y;
        if (abs(Px) < 0.01) Px = 0;
        if (abs(Py) < 0.01) Py = 0;
        Px_sum += Px;
        Py_sum += Py;

        text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
        text(nf(abs(P_0), 0, 2), p.x + col_2 - 15, p.y - 15 + pos_y);

        text(angle_1, p.x + col_3 - 15, p.y - 15 + pos_y);
        text(nf(round(Px / 1000, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
        text(nf(round(Py / 1000, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);

        //** LoadIcon
        let x_1 = p.x + col_1 - 85;
        let y_1 = p.y - 15 + pos_y;
        this.DisplayLoadIcon(x_1, y_1, radians(angle_1));
        pos_y += 50;
      } else if (nodeSystem.nodeArray[i].nodeLoadArray.length == 1) {
        let P_0 = nf(
          nodeSystem.nodeArray[i].nodeLoadArray[0].load / 1000,
          0,
          2
        );

        let angle_0 = nf(
          degrees(nodeSystem.nodeArray[i].nodeLoadArray[0].load_angle),
          0,
          1
        );

        Px = nodeSystem.nodeArray[i].nodeLoadArray[0].load_x;
        Py = nodeSystem.nodeArray[i].nodeLoadArray[0].load_y;
        if (abs(Px) < 0.01) Px = 0;
        if (abs(Py) < 0.01) Py = 0;
        Px_sum += Px;
        Py_sum += Py;

        text(i, p.x + col_1 - 15, p.y - 15 + pos_y);
        text(nf(abs(P_0), 0, 2), p.x + col_2 - 15, p.y - 15 + pos_y);

        text(angle_0, p.x + col_3 - 15, p.y - 15 + pos_y);
        text(nf(round(Px / 1000, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
        text(nf(round(Py / 1000, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);

        //** LoadIcon
        let x = p.x + col_1 - 85;
        let y = p.y - 15 + pos_y;

        let factor = 0;
        if (nodeSystem.nodeArray[i].testLoadExist) factor = PI;
        this.DisplayLoadIcon(x, y, radians(angle_0) + factor);

        pos_y += 50;
      }

      pop();
    }

    //** Px_sum & Py_sum
    push();
    textAlign(RIGHT, CENTER);
    if (abs(Px_sum) < 0.01) Px_sum = 0;
    if (abs(Py_sum) < 0.01) Py_sum = 0;
    text(nf(round(Px_sum / 1000, 2), 0, 2), p.x + col_4 - 15, p.y - 15 + pos_y);
    text(nf(round(Py_sum / 1000, 2), 0, 2), p.x + col_5 - 15, p.y - 15 + pos_y);
    pop();
  }
  HighligthLoad(pos) {
    let p = this.insertPointTabelLoad;

    let col_0 = 0; //** Element
    let col_5 = 700; //** Force

    let length = nodeSystem.loadsInTotal;

    let top_Y = p.y + 100;
    let bottom_Y = p.y + 100 + length * 50;
    let left_X = p.x + col_0;
    let rigth_X = p.x + col_5;

    let w = rigth_X - left_X;
    let h = bottom_Y - top_Y;
    //rect(left_X, top_Y, w, h);

    this.rowOverlapLoad = -1;
    this.colOverlapLoad = -1;

    //** Only check below if in table
    if (
      left_X < mousePosWorld.x &&
      mousePosWorld.x < rigth_X &&
      top_Y < mousePosWorld.y &&
      mousePosWorld.y < bottom_Y
    ) {
      //*******
      this.inLoadTable = true; //** set to false at if() end

      //** Find row in table
      let distToTop_Y = dist(p.x, mousePosWorld.y, p.x, top_Y);
      let rowOverlapped = int(distToTop_Y / 50);
      //** console.log("table line 97: " + rowOverlapped);

      //** Find col in table
      let distToLeft_X = dist(mousePosWorld.x, p.y, left_X + 100, p.y);
      let colOverlapped = int(distToLeft_X / 150);

      //** Find node and support
      //** covnert row to node and supportNumber
      let testValue = rowOverlapped;
      let node = null;
      let load = null;

      // noprotect
      for (let i = 0; i < nodeSystem.nodeArray.length; i++) {
        let loadsInNode = nodeSystem.nodeArray[i].loadExist
          ? nodeSystem.nodeArray[i].nodeLoadArray.length
          : 0;

        testValue -= loadsInNode;

        if (testValue < 0) {
          node = i;
          load = loadsInNode + testValue;
          break;
        }
      }

      this.rowOverlapLoad = rowOverlapped;
      this.colOverlapLoad = colOverlapped;
      this.nodeLoad = node;
      this.load = load;

      //console.log(rowOverlapped)
      //** Hihligth node
      //** Hihligth node
      if (colOverlapped >= 0) {
        push();
        fill(0, 255, 0, 100);
        noStroke();
        let x = nodeSystem.nodeArray[node].nodeLoadArray[load].fixPointLoad.x;
        let y = nodeSystem.nodeArray[node].nodeLoadArray[load].fixPointLoad.y;
        circle(x, y, 40);

        fill(0, 255, 0, 50);
        rect(left_X + 5, top_Y + 5 + this.rowOverlapLoad * 50, w - 5, 40);

        pop();
      }
    } else {
      this.inLoadTable = false;
      test = false; //** test control buttonRollor overlapCiffer;
    }
  }
  HighligthLoadInTable(pos) {
    if (nodeSystem.loadsInTotal == 0) return;
    let node;
    let loadNumber;

    // Hover takes priority
    if (nodeSystem.loadNodeOverlap != null) {
      node = nodeSystem.loadNodeOverlap; // Node currently hovered
      loadNumber = nodeSystem.loadNumber;
    }
    // Otherwise use logged support
    else if (loadNodeLogged != null && loadNumberLogged != null) {
      node = loadNodeLogged;
      loadNumber = loadNumberLogged;
    } else return;

    let p = this.insertPointTabelLoad;

    let countLoads = 0;

    // Count supports in previous nodes
    // noprotect
    for (let i = 0; i < node; i++) {
      countLoads += nodeSystem.nodeArray[i].nodeLoadArray.length;
    }

    countLoads += loadNumber;
    //if(countLoads == 0) return;

    push();

    /*
     //** highligth supportFixPoint
  let x = nodeSystem.nodeArray[node].nodeLoadArray[loadNumber].fixPointLoad.x;
  let y = nodeSystem.nodeArray[node].nodeLoadArray[loadNumber].fixPointLoad.y;
    noStroke();
    fill(0,255,0,100);
  circle(x,y,20)
  */

    translate(p.x, p.y);

    let y1 = 100 + countLoads * 50;
    noStroke();
    fill(0, 255, 0, 50);
    rect(5, y1 + 5, 690, 40);

    pop();
  }
  DisplayButtonRollorInTable_Load(pos) {
    push();
    let p = this.insertPointTabelLoad;

    //** Hihligth node
    if (this.colOverlapLoad == 0) {
      push();
      fill(0, 255, 0, 100);
      noStroke();
      let x =
        nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[this.load]
          .fixPointLoad.x;
      let y =
        nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[this.load]
          .fixPointLoad.y;
      circle(x, y, 40);

      let translatePoint_Load = new p5.Vector();
      translatePoint_Load.x = p.x + 255 - 17.5;
      translatePoint_Load.y = p.y + 145 + this.rowOverlapLoad * 50;

      //** Translate
      translate(translatePoint_Load.x, translatePoint_Load.y);

      nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[
        this.load
      ].graphPosNoScaleTable_Load = new p5.Vector.sub(
        mousePosWorld,
        translatePoint_Load
      );

      //** Show buttonRoller if mouseY is in cell
      let test = pos.y - translatePoint_Load.y;
      if (test > -40 && test <= -4) {
        noStroke();
        fill(255, 255, 255);
        rect(-115, -40, 120, 40);

        fill(0);
        //** Display buttonRollor and ReadValue
        let posToDisplayButtonRollor =
          nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[this.load]
            .graphPosNoScaleTable_Load;

        nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[
          this.load
        ].buttonRollor_load.DisplayButonRollor(posToDisplayButtonRollor);

        nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[this.load].load =
          nodeSystem.nodeArray[this.nodeLoad].nodeLoadArray[
            this.load
          ].buttonRollor_load.ReadValue() * 1000;
      }
      pop();
    }
  }
  DisplayLoadIcon(posX, posY, angle) {
    push();

    //   let factor =1
    // if(nodeSystem.nodeArray[i].testLoadExist) factor = PI;

    translate(posX + 20, posY - 25);
    scale(0.5);

    //** Rotate around center of bounding box
    translate(0, 40);
    rotate(-angle - PI / 2);
    translate(0, -40);

    //**LoadArrow
    fill(0);
    stroke(0);
    strokeWeight(2);
    triangle(0, 15, 0 - 10, 0 + 30, 0 + 10, 0 + 30);

    strokeWeight(5);
    line(0, 30, 0, 60);

    pop();
  }

  //** Move
  TableMoveSteps(pos) {
    //**pos.y in multioplum of stepChange
    //let stepChange = 10; //*scaleGeo;
    pos.x = round(pos.x / stepSize) * stepSize;
    pos.y = round(pos.y / stepSize) * stepSize;
    return pos;
  }
}
