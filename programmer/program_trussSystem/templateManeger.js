class TemplateManager {
  constructor(posX, posY) {
    this.insertPoint = new p5.Vector(posX, posY);
    this.templateArray = [];

    this.w = 350;
    this.h = 250;
    this.spacing = 50;

    this.selectedTemplate = -1;
  }

  AddTemplate(template) {
    this.templateArray.push(template);
  }

  DrawTemplatesBackground() {
    for (let i = 0; i < this.templateArray.length; i++) {
      let template = this.templateArray[i];

      let x = this.insertPoint.x + i * (this.w + this.spacing);
      let y = this.insertPoint.y;

      //** Draw poster
      template.DrawPreview(x, y, this.w, this.h);

      //** Draw figure on poster
      let topLeftX = x;
      let topLeftY = y;

      if (i == 0) this.DrawFigure_0(topLeftX, topLeftY);
      if (i == 1) this.DrawFigure_1(topLeftX, topLeftY);
      if (i == 2) this.DrawFigure_2(topLeftX, topLeftY);
    }
  }

  /*
  DrawTemplatesBackground(w, h, spacing) {
    for (let i = 0; i < this.templateArray.length; i++) {
      let template = this.templateArray[i];

      template.DrawPreview(
        this.insertPoint.x + i * (w + spacing),
        this.insertPoint.y,
        w,
        h
      );
    }
  }
  */

  SelectTemplate(pos) {
    for (let i = 0; i < this.templateArray.length; i++) {
      let px = this.insertPoint.x + i * (this.w + this.spacing);

      if (
        pos.x >= px &&
        pos.x <= px + this.w &&
        pos.y >= this.insertPoint.y &&
        pos.y <= this.insertPoint.y + this.h
      ) {
        // Deselect all
        for (let j = 0; j < this.templateArray.length; j++) {
          this.templateArray[j].selected = false;
        }

        // Select chosen template
        this.templateArray[i].Select();
        this.selectedTemplate = i;

        return true;
      }
    }

    return false;
  }

  CreateSelectedTemplate() {
    if (this.selectedTemplate < 0) return;

    switch (this.selectedTemplate) {
      case 0: {
        this.DeleteAllBeforeNew();
        this.CreateTemplate_0();
        this.selectedTemplate = -1;
        break;
      }

      case 1: {
        this.DeleteAllBeforeNew();
        this.CreateTemplate_1();
        this.selectedTemplate = -1;
        break;
      }

      case 2: {
        this.DeleteAllBeforeNew();
        this.CreateTemplate_2();
        this.selectedTemplate = -1;
        break;
      }
    }

    //this.templateArray[this.selectedTemplate].Create();
  }

  DeleteAllBeforeNew() {
    elementSystem.elementArray = [];
    nodeSystem.nodeArray = [];
  }

  //*** Start
  CreateTemplate_0() {
    //console.log("create template 0");

    let node_0_pos = new p5.Vector(500 + 300, 1750 + 250);
    let node_1_pos = new p5.Vector(800 + 300, 1650 + 250);
    let node_2_pos = new p5.Vector(800 + 300, 1450 + 250);
    let node_3_pos = new p5.Vector(1100 + 300, 1750 + 250);

    let node_0 = new Node(0, node_0_pos);
    let node_1 = new Node(1, node_1_pos);
    let node_2 = new Node(2, node_2_pos);
    let node_3 = new Node(3, node_3_pos);

    //** NodeSystem
    nodeSystem.nodeArray.push(node_0);
    nodeSystem.nodeArray.push(node_1);
    nodeSystem.nodeArray.push(node_2);
    nodeSystem.nodeArray.push(node_3);

    //** NodeSystem Support
    nodeSystem.nodeArray[0].nodeSupportArray.push(
      new Support(node_0.pos, PI, node_0.ID)
    );
    nodeSystem.nodeArray[0].nodeSupportArray.push(
      new Support(node_0.pos, PI / 2, node_0.ID)
    );

    nodeSystem.nodeArray[3].nodeSupportArray.push(
      new Support(node_3.pos, PI / 2, node_3.ID)
    );

    //** NodeSystem Load
    nodeSystem.nodeArray[2].nodeLoadArray.push(
      new Load(node_2.pos, PI / 2, node_2.ID)
    );

    let element_0 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[1],
      10000, //** E
      1000, //** A
      0
    );

    let element_1 = new Element(
      nodeSystem.nodeArray[1],
      nodeSystem.nodeArray[2],
      10000,
      1000,
      0
    );

    let element_2 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[2],
      10000,
      1000,
      0
    );

    let element_3 = new Element(
      nodeSystem.nodeArray[2],
      nodeSystem.nodeArray[3],
      10000,
      1000,
      0
    );

    let element_4 = new Element(
      nodeSystem.nodeArray[1],
      nodeSystem.nodeArray[3],
      10000,
      1000,
      0
    );

    elementSystem.elementArray.push(element_0);
    elementSystem.elementArray.push(element_1);
    elementSystem.elementArray.push(element_2);
    elementSystem.elementArray.push(element_3);
    elementSystem.elementArray.push(element_4);
  }
  CreateTemplate_1() {
    //console.log("create template 1");

    //** Lower flange
    let node_0_pos = new p5.Vector(700, 1700 + 200);
    let node_1_pos = new p5.Vector(900, 1700 + 200);
    let node_2_pos = new p5.Vector(1100, 1700 + 200);
    let node_3_pos = new p5.Vector(1300, 1700 + 200);
    let node_4_pos = new p5.Vector(1500, 1700 + 200);

    let node_0 = new Node(0, node_0_pos);
    let node_1 = new Node(1, node_1_pos);
    let node_2 = new Node(2, node_2_pos);
    let node_3 = new Node(3, node_3_pos);
    let node_4 = new Node(4, node_4_pos);

    nodeSystem.nodeArray.push(node_0);
    nodeSystem.nodeArray.push(node_1);
    nodeSystem.nodeArray.push(node_2);
    nodeSystem.nodeArray.push(node_3);
    nodeSystem.nodeArray.push(node_4);

    //** Upper flange
    let node_5_pos = new p5.Vector(800, 1500 + 200);
    let node_6_pos = new p5.Vector(1000, 1500 + 200);
    let node_7_pos = new p5.Vector(1200, 1500 + 200);
    let node_8_pos = new p5.Vector(1400, 1500 + 200);

    let node_5 = new Node(5, node_5_pos);
    let node_6 = new Node(6, node_6_pos);
    let node_7 = new Node(7, node_7_pos);
    let node_8 = new Node(8, node_8_pos);

    nodeSystem.nodeArray.push(node_5);
    nodeSystem.nodeArray.push(node_6);
    nodeSystem.nodeArray.push(node_7);
    nodeSystem.nodeArray.push(node_8);

    //** Element Lower flange
    let element_0 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[1],
      10000, //** E
      1000, //** A
      0
    );

    let element_1 = new Element(
      nodeSystem.nodeArray[1],
      nodeSystem.nodeArray[2],
      10000,
      1000,
      0
    );

    let element_2 = new Element(
      nodeSystem.nodeArray[2],
      nodeSystem.nodeArray[3],
      10000,
      1000,
      0
    );

    let element_3 = new Element(
      nodeSystem.nodeArray[3],
      nodeSystem.nodeArray[4],
      10000,
      1000,
      0
    );

    elementSystem.elementArray.push(element_0);
    elementSystem.elementArray.push(element_1);
    elementSystem.elementArray.push(element_2);
    elementSystem.elementArray.push(element_3);

    //** Upper flange
    let element_4 = new Element(
      nodeSystem.nodeArray[5],
      nodeSystem.nodeArray[6],
      10000,
      1000,
      0
    );
    let element_5 = new Element(
      nodeSystem.nodeArray[6],
      nodeSystem.nodeArray[7],
      10000,
      1000,
      0
    );
    let element_6 = new Element(
      nodeSystem.nodeArray[7],
      nodeSystem.nodeArray[8],
      10000,
      1000,
      0
    );

    elementSystem.elementArray.push(element_4);
    elementSystem.elementArray.push(element_5);
    elementSystem.elementArray.push(element_6);

    //** Diagonaler
    let element_7 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[5],
      10000, //** E
      1000, //** A
      0
    );

    let element_8 = new Element(
      nodeSystem.nodeArray[5],
      nodeSystem.nodeArray[1],
      10000,
      1000,
      0
    );

    let element_9 = new Element(
      nodeSystem.nodeArray[1],
      nodeSystem.nodeArray[6],
      10000,
      1000,
      0
    );

    let element_10 = new Element(
      nodeSystem.nodeArray[6],
      nodeSystem.nodeArray[2],
      10000,
      1000,
      0
    );
    let element_11 = new Element(
      nodeSystem.nodeArray[2],
      nodeSystem.nodeArray[7],
      10000, //** E
      1000, //** A
      0
    );

    let element_12 = new Element(
      nodeSystem.nodeArray[7],
      nodeSystem.nodeArray[3],
      10000,
      1000,
      0
    );

    let element_13 = new Element(
      nodeSystem.nodeArray[3],
      nodeSystem.nodeArray[8],
      10000,
      1000,
      0
    );

    let element_14 = new Element(
      nodeSystem.nodeArray[8],
      nodeSystem.nodeArray[4],
      10000,
      1000,
      0
    );

    elementSystem.elementArray.push(element_7);
    elementSystem.elementArray.push(element_8);
    elementSystem.elementArray.push(element_9);
    elementSystem.elementArray.push(element_10);
    elementSystem.elementArray.push(element_11);
    elementSystem.elementArray.push(element_12);
    elementSystem.elementArray.push(element_13);
    elementSystem.elementArray.push(element_14);

    //** NodeSystem Support
    nodeSystem.nodeArray[0].nodeSupportArray.push(
      new Support(node_0.pos, PI, node_0.ID)
    );
    nodeSystem.nodeArray[0].nodeSupportArray.push(
      new Support(node_0.pos, PI / 2, node_0.ID)
    );
    nodeSystem.nodeArray[4].nodeSupportArray.push(
      new Support(node_4.pos, PI / 2, node_4.ID)
    );

    //** NodeSystem Load
    nodeSystem.nodeArray[6].nodeLoadArray.push(
      new Load(node_6.pos, PI / 2, node_6.ID)
    );
    nodeSystem.nodeArray[7].nodeLoadArray.push(
      new Load(node_7.pos, PI / 2, node_7.ID)
    );
  }
  CreateTemplate_2() {
    //console.log("create template 2");
    //** Lower flange
    let node_0_pos = new p5.Vector(800, 2200);
    let node_1_pos = new p5.Vector(1000, 2200);
    let node_2_pos = new p5.Vector(800, 2000);
    let node_3_pos = new p5.Vector(1000, 2000);
    let node_4_pos = new p5.Vector(800, 1800);
    let node_5_pos = new p5.Vector(1000, 1800);
    let node_6_pos = new p5.Vector(1200, 1800);
    let node_7_pos = new p5.Vector(1400, 1800);
    let node_8_pos = new p5.Vector(1600, 1800);
    let node_9_pos = new p5.Vector(800, 1600);
    let node_10_pos = new p5.Vector(1000, 1600);
    let node_11_pos = new p5.Vector(1200, 1600);
    let node_12_pos = new p5.Vector(1400, 1600);

    let node_13_pos = new p5.Vector(600, 2200);
    let node_14_pos = new p5.Vector(600, 1400);

    let node_0 = new Node(0, node_0_pos);
    let node_1 = new Node(1, node_1_pos);
    let node_2 = new Node(2, node_2_pos);
    let node_3 = new Node(3, node_3_pos);
    let node_4 = new Node(4, node_4_pos);
    let node_5 = new Node(5, node_5_pos);
    let node_6 = new Node(6, node_6_pos);
    let node_7 = new Node(7, node_7_pos);
    let node_8 = new Node(8, node_8_pos);
    let node_9 = new Node(9, node_9_pos);
    let node_10 = new Node(10, node_10_pos);
    let node_11 = new Node(11, node_11_pos);
    let node_12 = new Node(12, node_12_pos);
    let node_13 = new Node(13, node_13_pos);
    let node_14 = new Node(14, node_14_pos);

    nodeSystem.nodeArray.push(node_0);
    nodeSystem.nodeArray.push(node_1);
    nodeSystem.nodeArray.push(node_2);
    nodeSystem.nodeArray.push(node_3);
    nodeSystem.nodeArray.push(node_4);
    nodeSystem.nodeArray.push(node_5);
    nodeSystem.nodeArray.push(node_6);
    nodeSystem.nodeArray.push(node_7);
    nodeSystem.nodeArray.push(node_8);
    nodeSystem.nodeArray.push(node_9);
    nodeSystem.nodeArray.push(node_10);
    nodeSystem.nodeArray.push(node_11);
    nodeSystem.nodeArray.push(node_12);
    nodeSystem.nodeArray.push(node_13);
    nodeSystem.nodeArray.push(node_14);

    let E=210000;

    //** Elements
    let element_0 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[2],
      E, //** E
      1000, //** A
      0
    );

    let element_1 = new Element(
      nodeSystem.nodeArray[2],
      nodeSystem.nodeArray[4],
      E,
      1000,
      0
    );

    let element_2 = new Element(
      nodeSystem.nodeArray[4],
      nodeSystem.nodeArray[9],
      E,
      1000,
      0
    );

    let element_3 = new Element(
      nodeSystem.nodeArray[1],
      nodeSystem.nodeArray[3],
      E,
      1000,
      0
    );

    let element_4 = new Element(
      nodeSystem.nodeArray[3],
      nodeSystem.nodeArray[5],
      E, //** E
      1000, //** A
      0
    );

    let element_5 = new Element(
      nodeSystem.nodeArray[5],
      nodeSystem.nodeArray[10],
      E,
      1000,
      0
    );

    let element_6 = new Element(
      nodeSystem.nodeArray[2],
      nodeSystem.nodeArray[3],
      E,
      1000,
      0
    );

    let element_7 = new Element(
      nodeSystem.nodeArray[4],
      nodeSystem.nodeArray[5],
      E,
      1000,
      0
    );

    let element_8 = new Element(
      nodeSystem.nodeArray[5],
      nodeSystem.nodeArray[6],
      E, //** E
      1000, //** A
      0
    );

    let element_9 = new Element(
      nodeSystem.nodeArray[6],
      nodeSystem.nodeArray[7],
      E,
      1000,
      0
    );

    let element_10 = new Element(
      nodeSystem.nodeArray[7],
      nodeSystem.nodeArray[8],
      E,
      1000,
      0
    );

    let element_11 = new Element(
      nodeSystem.nodeArray[9],
      nodeSystem.nodeArray[10],
      E,
      1000,
      0
    );

    let element_12 = new Element(
      nodeSystem.nodeArray[10],
      nodeSystem.nodeArray[11],
      E, //** E
      1000, //** A
      0
    );

    let element_13 = new Element(
      nodeSystem.nodeArray[11],
      nodeSystem.nodeArray[12],
      E,
      1000,
      0
    );

    let element_14 = new Element(
      nodeSystem.nodeArray[6],
      nodeSystem.nodeArray[11],
      E,
      1000,
      0
    );

    let element_15 = new Element(
      nodeSystem.nodeArray[7],
      nodeSystem.nodeArray[12],
      E,
      1000,
      0
    );

    let element_16 = new Element(
      nodeSystem.nodeArray[9],
      nodeSystem.nodeArray[14],
      E, //** E
      1000, //** A
      0
    );

    let element_17 = new Element(
      nodeSystem.nodeArray[13],
      nodeSystem.nodeArray[14],
      E,
      1000,
      0
    );

    let element_18 = new Element(
      nodeSystem.nodeArray[14],
      nodeSystem.nodeArray[12],
      E,
      1000,
      0
    );

    let element_19 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[3],
      E,
      1000,
      0
    );

    let element_20 = new Element(
      nodeSystem.nodeArray[2],
      nodeSystem.nodeArray[5],
      E, //** E
      1000, //** A
      0
    );

    let element_21 = new Element(
      nodeSystem.nodeArray[9],
      nodeSystem.nodeArray[5],
      E,
      1000,
      0
    );

    let element_22 = new Element(
      nodeSystem.nodeArray[10],
      nodeSystem.nodeArray[6],
      E,
      1000,
      0
    );

    let element_23 = new Element(
      nodeSystem.nodeArray[11],
      nodeSystem.nodeArray[7],
      E,
      1000,
      0
    );

    let element_24 = new Element(
      nodeSystem.nodeArray[12],
      nodeSystem.nodeArray[8],
      E, //** E
      1000, //** A
      0
    );
    let element_25 = new Element(
      nodeSystem.nodeArray[0],
      nodeSystem.nodeArray[1],
      E, //** E
      1000, //** A
      0
    );

    
    elementSystem.elementArray.push(element_0);
    elementSystem.elementArray.push(element_1);
    elementSystem.elementArray.push(element_2);
    elementSystem.elementArray.push(element_3);
    elementSystem.elementArray.push(element_4);
    elementSystem.elementArray.push(element_5);
    elementSystem.elementArray.push(element_6);
    elementSystem.elementArray.push(element_7);
    elementSystem.elementArray.push(element_8);
    elementSystem.elementArray.push(element_9);
    elementSystem.elementArray.push(element_10);
    elementSystem.elementArray.push(element_11);
    elementSystem.elementArray.push(element_12);
    elementSystem.elementArray.push(element_13);
    elementSystem.elementArray.push(element_14);
    elementSystem.elementArray.push(element_15);
    elementSystem.elementArray.push(element_16);
    elementSystem.elementArray.push(element_17);
    elementSystem.elementArray.push(element_18);
    elementSystem.elementArray.push(element_19);
    elementSystem.elementArray.push(element_20);
    elementSystem.elementArray.push(element_21);
    elementSystem.elementArray.push(element_22);
    elementSystem.elementArray.push(element_23);
    elementSystem.elementArray.push(element_24);
    elementSystem.elementArray.push(element_25);

    //** NodeSystem Support
    nodeSystem.nodeArray[0].nodeSupportArray.push(
      new Support(node_0.pos, PI, node_0.ID)
    );
    nodeSystem.nodeArray[0].nodeSupportArray.push(
      new Support(node_0.pos, PI / 2, node_0.ID)
    );
    nodeSystem.nodeArray[13].nodeSupportArray.push(
      new Support(node_13.pos, PI, node_13.ID)
    );
    nodeSystem.nodeArray[13].nodeSupportArray.push(
      new Support(node_13.pos, PI / 2, node_13.ID)
    );
    nodeSystem.nodeArray[1].nodeSupportArray.push(
      new Support(node_1.pos, PI / 2, node_1.ID)
    );

    //** NodeSystem Load

    nodeSystem.nodeArray[8].nodeLoadArray.push(
      new Load(node_8.pos, PI / 2, node_8.ID)
    );
  }

  DrawFigure_0(x, y) {
    // Figure 1
    push();
    stroke(0);
    strokeWeight(2);
    circle(x, y, 2); //** Center

    translate(x + 125, y + 175);

    let n1 = new p5.Vector(-25, 0);
    let n2 = new p5.Vector(50, -25);
    let n3 = new p5.Vector(125, 0);
    let n4 = new p5.Vector(50, -75);

    //** Lines
    line(n1.x, n1.y, n2.x, n2.y); //**
    line(n2.x, n2.y, n3.x, n3.y); //**

    line(n1.x, n1.y, n4.x, n4.y); //**
    line(n2.x, n2.y, n4.x, n4.y); //**
    line(n3.x, n3.y, n4.x, n4.y); //**

    //** Supports
    push();
    translate(n1.x, n1.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 10, 15, 10);
    pop();

    push();
    translate(n3.x, n3.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 15, 15, 15);
    pop();

    //** Circles
    circle(n1.x, n1.y, 6);
    circle(n2.x, n2.y, 6);
    circle(n3.x, n3.y, 6);
    circle(n4.x, n4.y, 6);

    pop();
  }
  DrawFigure_1(x, y) {
    // Figure 2
    push();
    stroke(0);
    strokeWeight(2);
    circle(x, y, 2); //** Center

    translate(x + 75, y + 150);
    //** Lower
    let n1 = new p5.Vector(0, 0);
    let n2 = new p5.Vector(50, 0);
    let n3 = new p5.Vector(100, 0);
    let n4 = new p5.Vector(150, 0);
    let n5 = new p5.Vector(200, 0);

    //** Upper
    let n6 = new p5.Vector(25, -50);
    let n7 = new p5.Vector(75, -50);
    let n8 = new p5.Vector(125, -50);
    let n9 = new p5.Vector(175, -50);

    //** Lines
    line(n1.x, n1.y, n5.x, n5.y); //** Lower
    line(n6.x, n6.y, n9.x, n9.y); //** Upper

    line(n1.x, n1.y, n6.x, n6.y); //** Diagonal
    line(n2.x, n2.y, n7.x, n7.y); //** Diagonal
    line(n3.x, n3.y, n8.x, n8.y); //** Diagonal
    line(n4.x, n4.y, n9.x, n9.y); //** Diagonal
    line(n2.x, n2.y, n6.x, n6.y); //** Diagonal
    line(n3.x, n3.y, n7.x, n7.y); //** Diagonal
    line(n4.x, n4.y, n8.x, n8.y); //** Diagonal
    line(n5.x, n5.y, n9.x, n9.y); //** Diagonal

    //** Supports
    push();
    translate(n1.x, n1.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 10, 15, 10);
    pop();

    push();
    translate(n5.x, n5.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 15, 15, 15);
    pop();

    //** Circles
    circle(n1.x, n1.y, 6);
    circle(n2.x, n2.y, 6);
    circle(n3.x, n3.y, 6);
    circle(n4.x, n4.y, 6);
    circle(n5.x, n5.y, 6);
    circle(n6.x, n6.y, 6);
    circle(n7.x, n7.y, 6);
    circle(n8.x, n8.y, 6);
    circle(n9.x, n9.y, 6);

    pop();
  }
  DrawFigure_2(x, y) {
    // Figure 3
    push();
    stroke(0);
    strokeWeight(2);
    circle(x, y, 2); //** Center

    translate(x + 100, y + 225);
    //** Tower Left
    let n1 = new p5.Vector(0, 0);
    let n2 = new p5.Vector(0, -50);
    let n3 = new p5.Vector(0, -100);
    let n4 = new p5.Vector(0, -150);

    //** Tower rigth
    let n5 = new p5.Vector(50, 0);
    let n6 = new p5.Vector(50, -50);
    let n7 = new p5.Vector(50, -100);
    let n8 = new p5.Vector(50, -150);

    //** left anchor
    let n9 = new p5.Vector(-50, 0);
    let n10 = new p5.Vector(-50, -200);

    //** Beam upper
    let n11 = new p5.Vector(100, -150);
    let n12 = new p5.Vector(150, -150);

    //** Beam Lower
    let n13 = new p5.Vector(100, -100);
    let n14 = new p5.Vector(150, -100);
    let n15 = new p5.Vector(200, -100);

    //** Lines
    line(n1.x, n1.y, n4.x, n4.y); //** Left
    line(n5.x, n5.y, n8.x, n8.y); //** Rigth

    line(n1.x, n1.y, n6.x, n6.y); //** Diagonal
    line(n2.x, n2.y, n7.x, n7.y); //** Diagonal
    line(n3.x, n3.y, n8.x, n8.y); //** Diagonal
    line(n2.x, n2.y, n6.x, n6.y); //** Diagonal

    line(n4.x, n4.y, n10.x, n10.y); //** Anchor
    line(n9.x, n9.y, n10.x, n10.y); //** Anchor
    line(n10.x, n10.y, n12.x, n12.y); //** Anchor

    line(n3.x, n3.y, n15.x, n15.y); //** Beam Lower
    line(n4.x, n4.y, n12.x, n12.y); //** Beam Upper

    line(n11.x, n11.y, n13.x, n13.y); //** Diagonal
    line(n12.x, n12.y, n14.x, n14.y); //** Diagonal

    line(n13.x, n13.y, n8.x, n8.y); //** Diagonal
    line(n14.x, n14.y, n11.x, n11.y); //** Diagonal
    line(n15.x, n15.y, n12.x, n12.y); //** Diagonal

    //** Supports
    push();
    translate(n9.x, n9.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 10, 15, 10);
    pop();

    push();
    translate(n1.x, n1.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 10, 15, 10);
    pop();

    push();
    translate(n5.x, n5.y);
    fill(100, 100, 100, 100);
    triangle(0, 0, -10, 10, 10, 10);
    line(-15, 15, 15, 15);
    pop();

    //** Circles
    circle(n1.x, n1.y, 6);
    circle(n2.x, n2.y, 6);
    circle(n3.x, n3.y, 6);
    circle(n4.x, n4.y, 6);
    circle(n5.x, n5.y, 6);
    circle(n6.x, n6.y, 6);
    circle(n7.x, n7.y, 6);
    circle(n8.x, n8.y, 6);
    circle(n9.x, n9.y, 6);
    circle(n10.x, n10.y, 6);
    circle(n11.x, n11.y, 6);
    circle(n12.x, n12.y, 6);
    circle(n13.x, n13.y, 6);
    circle(n14.x, n14.y, 6);
    circle(n15.x, n15.y, 6);

    pop();
  }
}
