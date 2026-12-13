//** To do rev. F
//** Predetermined stuctures (templates)
//** TestLoad showed from deformed node!
//** StrutAndTie Add itteration med closestIntersection if struts left
//** Mark element and node in matrix (if showed)
//** scale forces/reaction so that relative size match.
//** show local stiffness Matrix
//** Check Reactions in table
//** Test ..... 2k + u = s

//** 
//** console.log(millis()-a)
let calcNeeded = false;
let scaleGeo = 100;
let stepSize = 50;

let logNode = false;
let logNodePosInArray = null;

let logTempNode = false;
let logTempNodePosInArray = null;

//** Support
let supportFixPointLogged = false;
let supportNodeLogged = null;
let supportNumberLogged = null;

//** Load
let loadFixPointLogged = false;
let loadNodeLogged = null;
let loadNumberLogged = null;

//** testLoad
testLoad = false;

//** mouseWheel
let test = false;
let testGlobal_E = false; //** Element
let testGlobal_A = false; //** Element
let testGlobal_C = false; //** Support
let testGlobal_P = false; //** Support

//** mouseButton
let oneTime = true;

let buttonArray = [];
let buttonArray_2 = [];

//**Limit mouse call to one call;
let mouseButtonIsClicked = false; //** Used with button
let mouseIsReleased = true;

//** startPan
let size = 6;

//**Tables
let tables;

//** Pan and Zoom ** Start **
let mousePosScreen = new p5.Vector(0, 0);
let mousePosWorld = new p5.Vector(0, 0);
let mousePosWorldPre = new p5.Vector(0, 0);
let scaleFactorStep = 1.1; // [1;xx] 1 = ingen scale, 2 = dobbelt/halvering
let movingObject = false; //** flag used in pan

let S = new p5.Vector(0.5, 0.5); //**ScaleFactor
let T = new p5.Vector(0, 0);
let T1 = new p5.Vector(0, 0); //**ScaleFactor (svarer til translation tilbage til origo)

let startPan = new p5.Vector(0, 0);
//** Pan and Zoom ** End **

let paper;
let changeSystem;
let matrixSolve;
let matrixSolve_A; //** used only to display and define insertPoint

//** Default
let matrix_0;
let matrix_1;

let matrix_A = [];
let matrix_B = [];
let matrix_x = [];


//**
let nodeSystem;
let elementSystem;
let supportSystem;

function setup() {
  createCanvas(windowWidth - 20, windowHeight - 20);

  
  //** GitHub setUp - Start 
  let canvas = createCanvas(
    document.getElementById("programvindue").clientWidth,
    document.getElementById("programvindue").clientHeight
  );

  canvas.parent("programvindue");
  //** GitHub setUp - End 
  

  paper = new Paper();
  changeSystem = new ChangeSystem();
  matrixSolve = new Matrix(); //** MatrixSolve Ax=B;
  matrixSolve_A = new Matrix(); //** MatrixSolve Ax=B;
  nodeSystem = new NodeSystem();
  elementSystem = new ElementSystem();
  supportSystem = new SupportSystem();
  tables = new Table();
  strutAndTie = new StrutAndTie();
  graph = new Graph();
  template = new Template();

  //**Paper
  paper_0 = new Paper(0, 0);
  paper_1 = new Paper(2200, 0);

  let xPosAdd = 405;
  let xPosDelete = 455;

  button_Node_Add = new Button(
    (pos1x = xPosAdd),
    (pos1y = 495),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Node_Delete = new Button(
    (pos1x = xPosDelete),
    (pos1y = 495),
    (pos2x = 870),
    (pos3x = 970),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Element_Add = new Button(
    (pos1x = xPosAdd),
    (pos1y = 545),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Element_Delete = new Button(
    (pos1x = xPosDelete),
    (pos1y = 545),
    (pos2x = 870),
    (pos3x = 970),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_TestLoad = new Button(
    (pos1x = xPosAdd),
    (pos1y = 745),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = 1) //**-1 => OFF, +1 => ON
  );

  button_Support_Add = new Button(
    (pos1x = xPosAdd),
    (pos1y = 595),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Load_Delete = new Button(
    (pos1x = xPosDelete),
    (pos1y = 695),
    (pos2x = 870),
    (pos3x = 970),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Load_Add = new Button(
    (pos1x = xPosAdd),
    (pos1y = 695),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Support_Delete = new Button(
    (pos1x = xPosDelete),
    (pos1y = 595),
    (pos2x = 870),
    (pos3x = 970),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  buttonArray.push(
    button_Node_Add,
    button_Node_Delete,
    button_Element_Add,
    button_Element_Delete,
    button_TestLoad,
    button_Support_Add,
    button_Support_Delete,
    button_Load_Delete,
    button_Load_Add
  );

  //** DISPLAY BUTTONS
  button_Stiffness_Global = new Button(
    (pos1x = xPosAdd + 400),
    (pos1y = 495),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = 1) //**-1 => OFF, +1 => ON
  );

  button_Stiffness_Local = new Button(
    (pos1x = xPosAdd + 400),
    (pos1y = 545),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_ForceColor = new Button(
    (pos1x = xPosAdd + 400),
    (pos1y = 645),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = 1) //**-1 => OFF, +1 => ON
  );

  button_Stiffness_EA = new Button(
    (pos1x = xPosAdd + 400),
    (pos1y = 695),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  button_Def = new Button(
    (pos1x = xPosAdd + 400),
    (pos1y = 745),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = 1) //**-1 => OFF, +1 => ON
  );

  button_StrutAndTie = new Button(
    (pos1x = xPosAdd + 400),
    (pos1y = 795),
    (pos2x = 500),
    (pos3x = 670),
    (textPro = ""),
    (buttonWidth = 40),
    (buttonHeight = 40),
    (state = -1) //**-1 => OFF, +1 => ON
  );

  buttonArray_2.push(
    button_Stiffness_Global,
    button_Stiffness_Local,
    button_ForceColor,
    button_Stiffness_EA,
    button_Def,
    button_StrutAndTie
  );

  //** ButtonRollor
  let adjust = 150;

  buttonRollor_E = new ButtonRollor(
    (pos1x = 400), //** textPro BR
    (pos1y = 1145), //** textPro BR
    (pos2x = 450), //** "=" BR
    (pos3x = 595), //** ciffers BL
    (pos4x = 700), //** unit BR
    (prefix = 3),
    (sufix = 2),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "E"),
    (textMid = "="),
    (textPre = "N/mm"),
    (startValue = 10),
    (minValue = 0.1),
    (maxValue = 950)
  );

  buttonRollor_A = new ButtonRollor(
    (pos1x = 400), //** textPro BR
    (pos1y = 1195), //** textPro BR
    (pos2x = 450), //** "=" BR
    (pos3x = 595), //** ciffers BL
    (pos4x = 700), //** unit BR
    (prefix = 3),
    (sufix = 2),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "A"),
    (textMid = "="),
    (textPre = "mm"),
    (startValue = 1),
    (minValue = 0.1),
    (maxValue = 999)
  );

  let adjust_x = 500;
  buttonRollor_C = new ButtonRollor(
    (pos1x = 400 + adjust_x), //** textPro BR
    (pos1y = 1145), //** textPro BR
    (pos2x = 450 + adjust_x), //** "=" BR
    (pos3x = 595 + adjust_x), //** ciffers BL
    (pos4x = 610 + adjust_x), //** unit BR
    (prefix = 3),
    (sufix = 2),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "C"),
    (textMid = "="),
    (textPre = "kN/mm"),
    (startValue = 10),
    (minValue = 0.1),
    (maxValue = 999)
  );

  adjust_x = 900;
  buttonRollor_P = new ButtonRollor(
    (pos1x = 400 + adjust_x), //** textPro BR
    (pos1y = 1145), //** textPro BR
    (pos2x = 450 + adjust_x), //** "=" BR
    (pos3x = 595 + adjust_x), //** ciffers BL
    (pos4x = 610 + adjust_x), //** unit BR
    (prefix = 3),
    (sufix = 2),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "P"),
    (textMid = "="),
    (textPre = "kN"),
    (startValue = 10),
    (minValue = 0.1),
    (maxValue = 999)
  );

  adjust = 700;
  buttonRollor_strut_Thickness = new ButtonRollor(
    (pos1x = 950), //** textPro BR
    (pos1y = 845), //** textPro BR
    (pos2x = 480 + adjust), //** "=" BR
    (pos3x = 595 + adjust), //** ciffers BL
    (pos4x = 610 + adjust), //** unit BR
    (prefix = 3),
    (sufix = 1),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "Strut Thickness"),
    (textMid = ":"),
    (textPre = "mm"),
    (startValue = 100),
    (minValue = 0.1),
    (maxValue = 999)
  );

  adjust = 700;
  buttonRollor_strut_StressLimit = new ButtonRollor(
    (pos1x = 950), //** textPro BR
    (pos1y = 895), //** textPro BR
    (pos2x = 480 + adjust), //** "=" BR
    (pos3x = 595 + adjust), //** ciffers BL
    (pos4x = 610 + adjust), //** unit BR
    (prefix = 3),
    (sufix = 1),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "Strut StressLimit"),
    (textMid = ":"),
    (textPre = "Mpa"),
    (startValue = 1),
    (minValue = 0.1),
    (maxValue = 999)
  );

  let adjust_scaleGeo = 150;
  buttonRollor_scaleGeo = new ButtonRollor(
    (pos1x = 400), //** textPro BR
    (pos1y = 895), //** textPro BR
    (pos2x = 505 + adjust_scaleGeo), //** "=" BR
    (pos3x = 595 + adjust_scaleGeo), //** ciffers BL
    (pos4x = 610 + adjust_scaleGeo), //** unit BR
    (prefix = 3),
    (sufix = 0),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "Scale Geometry"),
    (textMid = "1:"),
    (textPre = ""),
    (startValue = 100),
    (minValue = 1),
    (maxValue = 999)
  );

  let adjust_scaleDef = 150;
  buttonRollor_scaleDef = new ButtonRollor(
    (pos1x = 400), //** textPro BR
    (pos1y = 945), //** textPro BR
    (pos2x = 505 + adjust_scaleDef), //** "=" BR
    (pos3x = 595 + adjust_scaleDef), //** ciffers BL
    (pos4x = 610 + adjust_scaleDef), //** unit BR
    (prefix = 3),
    (sufix = 0),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "Scale Def"),
    (textMid = "1:"),
    (textPre = ""),
    (startValue = 10),
    (minValue = 1),
    (maxValue = 999)
  );

    let adjust_stepSize = 0;
  buttonRollor_stepSize = new ButtonRollor(
    (pos1x = 400), //** textPro BR
    (pos1y = 995), //** textPro BR
    (pos2x = 505 + adjust_stepSize), //** "=" BR
    (pos3x = 595 + adjust_stepSize), //** ciffers BL
    (pos4x = 610 + adjust_stepSize), //** unit BR
    (prefix = 3),
    (sufix = 0),
    (buttonWidth = 20),
    (buttonHeight = 40),
    (letterSize = 30),
    (textPro = "StepSize"),
    (textMid = ""),
    (textPre = "mm"),
    (startValue = 50),
    (minValue = 1),
    (maxValue = 999)
  );

  
  //** Start **
//** Template
  templateManager = new TemplateManager(1250,450);

  templateManager.AddTemplate(
    new Template(0, "1"
    )
  );

  templateManager.AddTemplate(
    new Template(1, "2"
    )
  );

  templateManager.AddTemplate(
    new Template(2, "3"
    )
  );
  
  templateManager.CreateTemplate_1();


  matrix_0 = elementSystem.elementArray[0].stiffnessMatrix_Local;
  matrix_1 = elementSystem.elementArray[1].stiffnessMatrix_Local;








  
}


//** GitHub - Rezise browserWindow 
function windowResized() {
    const programvindue = document.getElementById("programvindue");

    if (programvindue) {
        resizeCanvas(
            programvindue.clientWidth,
            programvindue.clientHeight
        );
    }
}
//** GitHub - Rezise browserWindow 


function draw() {
  background(120);
  /*
  console.log(
    "Sketch line 246 ** program running ** calcNeeded ** " + calcNeeded
  );
  */
  // console.log("Sketch line 322 - inSupportTable " + tables.inSupportTable + " inElementTable " + tables.inElementTable)

  mousePosScreen.x = mouseX;
  mousePosScreen.y = mouseY;

  //changeSystem.MoveInSteps(mousePosScreen)

  mousePosWorld.x = (mousePosScreen.x - T.x) / S.x;
  mousePosWorld.y = (mousePosScreen.y - T.y) / S.y;

  //** PAN/ZOOM struktur
  //** MousePos ->
  //** Beregn mousePosWorld
  //** applyMatrix(T)
  //** applyMatrix(S)
  //** tegn verden
  //**

  //***** TRANSFORMATION *****
  applyMatrix(1, 0, 0, 1, T.x, T.y);
  applyMatrix(S.x, 0, 0, S.y, 0, 0);



  //*****PAN*****
  if (mouseIsPressed) {
    if (mouseButton === CENTER) {
      startPan.x = mouseX;
      startPan.y = mouseY;
    }
  }
  //*****PAN*****
  //console.log(nodeSystem.supportNodeOverlap)

  //***** PAN not possible if ******
  if (
    logNode ||
    logTempNode ||
    supportFixPointLogged ||
    loadFixPointLogged ||
    tables.countLoggedInsertPoints > 0
  ) {
    //** pan not possible
    movingObject = true;
  } else {
    //** can pan
    movingObject = false;
  }



  //template.DrawFigure_1(120, 150)
  //template.DrawFigure_2(300, 150)

  //****** CALC
  if (
    logNode ||
    logTempNode ||
    button_TestLoad.state == 1 ||
    button_Support_Add.state == 1 ||
    button_Support_Delete.state == 1 ||
    button_Node_Delete.state == 1 ||
    button_Element_Add.state == 1 ||
    button_Load_Delete.state == 1 ||
    button_Load_Add.state == 1 ||
    button_Stiffness_EA.state == 1 ||
    button_StrutAndTie.state == 1 ||
    loadFixPointLogged ||
    supportFixPointLogged ||
    tables.rowOverlapElement ||
    tables.rowOverlapSupport ||
    testGlobal_E ||
    testGlobal_A ||
    testGlobal_C ||
    testGlobal_P
  ) {
    calcNeeded = true;
  } else {
    calcNeeded = false;
  }
  //***** CALC ******
  //**Paper
  paper_0.DisplayPaperCross(6300, 3000); //**Page 1 A3 4200x3000
  //paper_1.DisplayPaperCross(2100, 3000); //**Page 2
  //paper_0.DisplayPaperBlank(2100, 3000);
  paper_0.DisplayHeader();
  paper_0.DisplayText();

    //****** Template
  templateManager.DrawTemplatesBackground(
    300,  // poster width
    200,  // poster height
    25    // spacing
  );
   templateManager.CreateSelectedTemplate();

  //**ButtonTekst
  push();
  textSize(30);
  textAlign(LEFT);
  text("Node", 520, 485);
  text("Element", 520, 535);
  text("Support", 520, 585);
  text("Load", 520, 685);
  text("TestLoad", 520, 735);

  text("StiffnessMatrix Global", 870, 485);
  text("StiffnessMatrix Local", 870, 535);
  text("Force color", 870, 635);
  text("Stiffness Relative EA", 870, 685);
  text("Deformation", 870, 735);
  text("Strut And Tie", 870, 785);

  text("Element Global", 400, 1085);
  text("Support Global", 900, 1085);
  text("Load Global", 1300, 1085);
  pop();

  //**Button
  let AddColor = color(0, 250, 0, 150);
  let DeleteColor = color(250, 0, 0, 150);
  button_Node_Add.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Node_Delete.DisplayButton(DeleteColor, 0);
  button_Element_Add.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Element_Delete.DisplayButton(DeleteColor, 0);
  button_Support_Add.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Support_Delete.DisplayButton(DeleteColor, 0);
  button_Load_Add.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Load_Delete.DisplayButton(DeleteColor, 0);
  button_TestLoad.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign

  button_Stiffness_Global.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Stiffness_Local.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_ForceColor.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Stiffness_EA.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_Def.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign
  button_StrutAndTie.DisplayButton(AddColor, 1); //**1 = AddSign, 0 = DeleteSign

  let left = 400;
  let right = 500;
  let top = 450;
  let bottom = 850;

  let left_2 = 800;
  let right_2 = 900;
  let top_2 = 450;
  let bottom_2 = 850;

  push();
  fill(0, 255, 0, 50);
  //rect(left, top, right - left, bottom - top);
  //rect(left_2, top_2, right_2 - left_2, bottom_2 - top_2);
  pop();

  //** TEST
  //**If tested in each loop => stall at some point
  if (left < mousePosWorld.x && mousePosWorld.x < right) {
    if (top < mousePosWorld.y && mousePosWorld.y < bottom) {
      // noprotect
      for (let i = 0, length = buttonArray.length; i < length; i++) {
        buttonArray[i].MouseOverlaps(mousePosWorld);
        buttonArray[i].SwitchFunction(mousePosWorld, buttonArray);
      }
    }
  }

  //** TEST
  //**If tested in each loop => stall at some point
  if (left_2 < mousePosWorld.x && mousePosWorld.x < right_2) {
    if (top_2 < mousePosWorld.y && mousePosWorld.y < bottom_2) {
      // noprotect
      for (let i = 0, length = buttonArray_2.length; i < length; i++) {
        buttonArray_2[i].MouseOverlaps(mousePosWorld);
        //buttonArray[i].SwitchFunction(mousePosWorld, buttonArray);
      }
    }
  }

  //console.log("sketch line 620 - struts " + nodeSystem.nodeArray[3].struts)



  //** ElementSystem
  elementSystem.DisplayElement();
  elementSystem.DisplayElementDef();
  elementSystem.DisplayElementColor();
  elementSystem.DisplayElementForceOnGraph();
  elementSystem.DisplayElementID();
  elementSystem.AdjustGlobal_E();
  elementSystem.AdjustGlobal_A();
  elementSystem.DisplayStiffness_EA();
  // console.log("SKETCH LINE 372... elementSystem display turned of. NodeSystem.length " + nodeSystem.nodeArray.length )

  //** Graph
  graph.DisplayAxis(nodeSystem);

  //** changeSystem.DeleteTempNodes must be placed before Test for overlap.
  changeSystem.DeleteTempNode(mousePosWorld);

  //** Test for node Overlap
  if (button_Element_Add.state == -1) {
    nodeSystem.OverlapNodeTest(mousePosWorld);
    nodeSystem.OverlapTempNodeTest(mousePosWorld);
  }

  if (button_Element_Add.state == 1) {
    nodeSystem.OverlapNodeTestForCreateElement(mousePosWorld);
    nodeSystem.OverlapTempNodeTestForCreateElement(mousePosWorld);
  }

  //** Node
  nodeSystem.DisplayNodeID();
  nodeSystem.DisplayTempNode();
  nodeSystem.DisplayNodeDef();
  nodeSystem.DisplayNodeSupport();
  nodeSystem.DisplaySupportReaction();
  nodeSystem.DisplayLoadValue();
  nodeSystem.DisplayNodeLoad();
  nodeSystem.CountSupportsInTotal();
  nodeSystem.CountLoadsInTotal();
  nodeSystem.AdjustGlobal_C();
  nodeSystem.AdjustGlobal_P();
  nodeSystem.HighligthNodeOverlap();

  //** test for overlap (sets nodeSystem.supportNodeOverlap & nodeSystem.supportNumber)
  nodeSystem.OverlapNodeSupportFixpoint(mousePosWorld);
  nodeSystem.OverlapNodeLoadFixpoint(mousePosWorld);
  //if (nodeSystem.supportNodeOverlap == null) return;
  //if (nodeSystem.supportNumber == null) return;

  //** Adjust System
  changeSystem.AddNode(mousePosWorld);
  if (button_TestLoad.state == -1) changeSystem.MoveNode(mousePosWorld);
  changeSystem.MoveTempNode(mousePosWorld);
  changeSystem.AddElement(mousePosWorld);
  changeSystem.AddSupport(mousePosWorld);
  changeSystem.DeleteSupport(mousePosWorld);
  changeSystem.AddLoad(mousePosWorld);
  changeSystem.DeleteNode(mousePosWorld);
  changeSystem.DeleteElement(mousePosWorld);
  changeSystem.DeleteLoad(mousePosWorld);
  changeSystem.AdjustSupportAngle(mousePosWorld);
  changeSystem.AdjustLoadAngle(mousePosWorld);


  //************************************************
  //** Tables **************************************
  //************************************************
  tables.DisplaySupportTable(mousePosWorld);
  tables.HighligthSupport(mousePosWorld);
  tables.HighligthSupportInTable(mousePosWorld);
  tables.DisplayButtonRollorInTable_Support(mousePosWorld);



  tables.DisplayLoadTable(mousePosWorld);
  tables.HighligthLoad(mousePosWorld);
  tables.HighligthLoadInTable(mousePosWorld);
  tables.DisplayButtonRollorInTable_Load(mousePosWorld);

  tables.DisplayNodeTable(mousePosWorld);
  tables.HighligthNode(mousePosWorld);
  tables.HighligthNodeInTable(mousePosWorld);


  
  tables.DisplayElementTable(mousePosWorld);
  tables.HighligthElement(mousePosWorld);
  tables.HighligthElementInTable(mousePosWorld);
  tables.HighLigthElementInMatrix(mousePosWorld);
  tables.DisplayButtonRollorInTable_Element(mousePosWorld);



  tables.OverlapInsertPoint(mousePosWorld);
  tables.MoveTable(mousePosWorld);

  /*
              push();
  fill(0);
  fill(255,0,0,60);
  circle(mousePosWorld.x, mousePosWorld.y, 50);
  pop()

*/


  //** Calulation Nedded FLAG
  //** CALC START **

  if (calcNeeded) {
    elementSystem.DataUpdate();
    elementSystem.UpdateID();
    elementSystem.UpdateNormalForce();

    //**MatrixSolve Ax=B
    matrix_A = matrixSolve.BuildStiffnessMatrixGlobal();
    matrix_B = matrixSolve.BuildLoadMatrix();

    //** LoadMatrix
    size = matrix_A[0].length;

    if (button_TestLoad.state == 1) {
      if (mouseIsPressed && logNode) testLoad = true;
      if (logNode) {
        let loadVector = p5.Vector.sub(
          mousePosWorld,
          nodeSystem.nodeArray[logNodePosInArray].pos
        );

        let node = nodeSystem.nodeArray[logNodePosInArray];

        //** objectVariable
        node.testLoadExist = true;

        //** Set Load
        if (oneTime && node.nodeLoadArray.length == 0) {
          node.nodeLoadArray.push(
            new Load(node.pos, loadVector.heading(), node.ID)
          );

          oneTime = false;
        }

        //** Adjust Load
        let load = node.nodeLoadArray[0];

        load.load_angle = -loadVector.heading();
        load.load = -loadVector.mag() * 100;

        //** Draw TestLoad
        let x = node.pos.x;
        let y = node.pos.y;

        let loadValue = nf(loadVector.mag() / 10, 0, 2);

        let alfa = loadVector.heading();

        push();
        strokeWeight(4);

        line(
          x,
          y,
          x + 2 * loadValue * cos(alfa),
          y + 2 * loadValue * sin(alfa)
        );

        let x_end = x + 2 * loadValue * cos(alfa);
        let y_end = y + 2 * loadValue * sin(alfa);
        translate(x_end, y_end);
        textSize(25);
        text(loadValue + " kN", 20, 10);
        rotate(alfa - PI / 2);
        translate(-x_end, -y_end);
        fill(0);
        triangle(x_end, y_end, x_end - 5, y_end - 10, x_end + 5, y_end - 10);
        pop();
      }
    }

    //** LoadMatrix
    //matrix_B[4] = [10000];

    //** SupportMatrix
    // matrix_A[0][0] = 1e5;
    // matrix_A[1][1] = 1e5;
    // matrix_A[4][4] = 1e5;
    // matrix_A[3][3] = 1e5;

    matrixSolve.InputData(matrix_A, matrix_B);
    matrixSolve.ForwardElimination();
    matrixSolve.BackwardSubstitution();
    matrix_x = matrixSolve.matrix_x;

    //** Def
    nodeSystem.NodeDef(matrix_x);
    nodeSystem.UpdateNodeID(); //** if node deleted
  }

  if (button_Stiffness_Local.state == 1) {
    //** Only displayMatrix if exist
    size = matrix_A[0].length;
    // noprotect
    for (let i = 0; i < elementSystem.elementArray.length; i++) {
      let matrix = elementSystem.elementArray[i].stiffnessMatrix_Local;
      matrixSolve.DisplayMatrix(
        2600,
        650 + size * 25 + i * 250,
        matrix,
        "Local stiffness - Element  " + i
      );
    }
    //matrixSolve.DisplayMatrix(1500, 500, matrix_1, "Local stiffness");
  }

  if (button_Stiffness_Global.state == 1) {
    //** Only displayMatrix if exist
    size = matrix_A[0].length;
    if (matrix_A.length > 0) {
      matrixSolve_A.DisplayMatrix(2600, 500, matrix_A, "Global stiffness");

      if (matrix_x.length > 0) {
        matrixSolve.DisplayMatrix(2625 + size * 100, 500, matrix_x, "Result");
      }

      if (matrix_B.length > 0) {
        matrixSolve.DisplayMatrix(
          2750 + size * 100,
          500,
          matrix_B,
          "LoadMatrix"
        );
      }
    }
  }

  //** ButtonRollor that do not move
  buttonRollor_E.DisplayButonRollor(mousePosWorld);
  buttonRollor_E.DisplayUnitsE();
  buttonRollor_A.DisplayButonRollor(mousePosWorld);
  buttonRollor_A.DisplayUnitsA();
  buttonRollor_C.DisplayButonRollor(mousePosWorld);
  buttonRollor_P.DisplayButonRollor(mousePosWorld);
  buttonRollor_scaleGeo.DisplayButonRollor(mousePosWorld);
  buttonRollor_stepSize.DisplayButonRollor(mousePosWorld);
  if (button_StrutAndTie.state == 1) {
    buttonRollor_strut_StressLimit.DisplayButonRollor(mousePosWorld);
    buttonRollor_strut_Thickness.DisplayButonRollor(mousePosWorld);
  }
  if (button_Def.state == 1) {
    buttonRollor_scaleDef.DisplayButonRollor(mousePosWorld);
  }

  //** ButtonRollor ReadValue **
  scaleGeo = buttonRollor_scaleGeo.ReadValue();
  stepSize = buttonRollor_stepSize.ReadValue()/10*100/scaleGeo;
  //scaleDef = buttonRollor_scaleDef.ReadValue();

  push();
  fill(0);
  circle(mousePosWorld.x, mousePosWorld.y, 5);
  fill(255,255,0,100);
  noStroke();
  pop();

  //** strutAndTie
  //** turn of because problems with som pos. values not defined (when deleted)
  if (
    button_Node_Delete.state == 1 ||
    button_Element_Delete.state == 1 ||
    button_Support_Delete.state == 1 ||
    button_Load_Delete.state == 1
  )
    button_StrutAndTie.state = -1;

  strutAndTie.StrutAndTieCalculate();

  /*
  for(let i=0;i<nodeSystem.nodeArray.length;i++)
  {console.log("sketch line 858 - i " + i + "  " + nodeSystem.nodeArray[i].struts.length)}
*/

  //console.log("********************* test: " + test);

  /*
if (buttonRollor_E.overlapCiffer && testGlobal_E ) console.log(" sktch line 763 .... buttonRollor_E.overlapCiffer " + buttonRollor_E.overlapCiffer + " + " + testGlobal_E);
*/
}

function mousePressed() {
  //** PAN
  if (mouseButton === LEFT) {
    startPan.x = mouseX;
    startPan.y = mouseY;
  }
  //** PAN

  //oneTime = false;
  mouseIsReleased = false;

  //** Template
    templateManager.SelectTemplate(
    createVector(mousePosWorld.x, mousePosWorld.y)
  );
}

function mouseReleased() {
  mouseIsReleased = true;
  //** Log
  logNode = false;
  logNodePosInArray = null;

  logTempNode = false;
  logTempNodePosInArray = null;

  mouseButtonIsClicked = false; //**Global variable
  oneTime = true;

  changeSystem.elementTempStarted = false;

  supportFixPointLogged = false;
  supportNodeLogged = null;
  supportNumberLogged = null;
  //changeSystem.startNode = null;

  loadFixPointLogged = false;
  loadNodeLogged = null;
  loadNumberLogged = null;

  //** testLoad
  testLoad = false;

  //******************************************************
  nodeSystem.ResetTestLoadVariable();

  //**Tables
  tables.countLoggedInsertPoints = 0;

  //** Flag pan
  movingObject = false;
}

//*****ZOOM*****
function mouseWheel(event) {
  //**Test for mouseWorld Overlaps buttonroller
  test = false;
  let logTableRowLoad = undefined;
  let logTableRowSupport = undefined;
  let logTableRowElement = undefined;
  let logTableColElement = undefined;

  //**Test for mouseWorld Overlaps buttonroller
  if (
    buttonRollor_E.overlapCiffer ||
    buttonRollor_A.overlapCiffer ||
    buttonRollor_C.overlapCiffer ||
    buttonRollor_P.overlapCiffer ||
    buttonRollor_strut_Thickness.overlapCiffer ||
    buttonRollor_strut_StressLimit.overlapCiffer ||
    buttonRollor_scaleGeo.overlapCiffer ||
    buttonRollor_scaleDef.overlapCiffer ||
    buttonRollor_stepSize.overlapCiffer
  )
    test = true;

  if (buttonRollor_E.overlapCiffer) testGlobal_E = true;
  else testGlobal_E = false; //** used for global E adjust

  if (buttonRollor_A.overlapCiffer) testGlobal_A = true;
  else testGlobal_A = false; //** used for global A adjust

  if (buttonRollor_C.overlapCiffer) testGlobal_C = true;
  else testGlobal_C = false; //** used for global C adjust

  if (buttonRollor_P.overlapCiffer) testGlobal_P = true;
  else testGlobal_P = false; //** used for global P adjust

  //** Support
  if (tables.rowOverlapSupport >= 0) {
    if (
      nodeSystem.nodeArray[tables.nodeSupport].nodeSupportArray[tables.support]
        .buttonRollor_C.overlapCiffer
    ) {
      //logTableRowSupport = tables.rowSupportTable;
      test = true;
    } //else test = false;
  }

  //** Load
  if (tables.rowOverlapLoad >= 0) {
    if (
      nodeSystem.nodeArray[tables.nodeLoad].nodeLoadArray[tables.load]
        .buttonRollor_load.overlapCiffer
    ) {
      //logTableRowSupport = tables.rowSupportTable;
      test = true;
    } //else test = false;
  }

  //** ElementsTable
  //* row & col logged in tables.DisplayElements(pos)
  //let rowSupportTable = tables.rowOverlapElement;
  //let colSupportTable = tables.colOverlapelement;
  if (tables.rowOverlapElement >= 0 && tables.colOverlapElement == 0) {
    if (
      elementSystem.elementArray[tables.rowOverlapElement].buttonRollor_E
        .overlapCiffer
    ) {
      //logTableRowElement = tables.rowElementTable;
      test = true;
    } //else test = false;
  }

  if (tables.rowOverlapElement >= 0 && tables.colOverlapElement == 1) {
    if (
      elementSystem.elementArray[tables.rowOverlapElement].buttonRollor_A
        .overlapCiffer
    ) {
      //logTableRowElement = tables.rowElementTable;
      test = true;
    } //else test = false;
  }

  if (test == false) {
    let oldScale = S.x;

    if (event.deltaY > 0) {
      S.x *= scaleFactorStep;
      S.y *= scaleFactorStep;
    }
    if (event.deltaY < 0) {
      S.x /= scaleFactorStep;
      S.y /= scaleFactorStep;
    }
    // Hold punktet under musen fast
    T.x = mouseX - (mouseX - T.x) * (S.x / oldScale);
    T.y = mouseY - (mouseY - T.y) * (S.y / oldScale);
  } else {
    let val = 0;

    if (event.deltaY > 0) val = -1;
    if (event.deltaY < 0) val = 1;

    buttonRollor_E.ChangeVal(val, mousePosWorld); //**E
    buttonRollor_A.ChangeVal(val, mousePosWorld); //**A
    buttonRollor_C.ChangeVal(val, mousePosWorld); //**C Support
    buttonRollor_P.ChangeVal(val, mousePosWorld); //**P Load
    buttonRollor_strut_Thickness.ChangeVal(val, mousePosWorld);
    buttonRollor_strut_StressLimit.ChangeVal(val, mousePosWorld);
    buttonRollor_scaleGeo.ChangeVal(val, mousePosWorld); //**scaleGeo
    buttonRollor_scaleDef.ChangeVal(val, mousePosWorld); //**scaleDef
    buttonRollor_stepSize.ChangeVal(val, mousePosWorld); //**scaleDef

    //console.log("********************* val: " + val);

    //** ElementTable ** E **
    if (tables.rowOverlapElement >= 0 && tables.colOverlapElement == 0) {
      let graphPosNoScaleTable_E =
        elementSystem.elementArray[tables.rowOverlapElement]
          .graphPosNoScaleTable_E;

      elementSystem.elementArray[
        tables.rowOverlapElement
      ].buttonRollor_E.ChangeVal(val, graphPosNoScaleTable_E);

      //** Set overlapCiffer = false => not stuck in true mode
      elementSystem.elementArray[
        tables.rowOverlapElement
      ].buttonRollor_E.overlapCiffer = false;
    }

    //** ElementTable ** A **
    if (tables.rowOverlapElement >= 0 && tables.colOverlapElement == 1) {
      let graphPosNoScaleTable_A =
        elementSystem.elementArray[tables.rowOverlapElement]
          .graphPosNoScaleTable_A;

      elementSystem.elementArray[
        tables.rowOverlapElement
      ].buttonRollor_A.ChangeVal(val, graphPosNoScaleTable_A);

      //** Set overlapCiffer = false => not stuck in true mode
      elementSystem.elementArray[
        tables.rowOverlapElement
      ].buttonRollor_A.overlapCiffer = false;
    }

    //** SupportTable **
    if (tables.rowOverlapSupport >= 0) {
      let graphPosNoScaleTable_C =
        nodeSystem.nodeArray[tables.nodeSupport].nodeSupportArray[
          tables.support
        ].graphPosNoScaleTable_C;

      nodeSystem.nodeArray[tables.nodeSupport].nodeSupportArray[
        tables.support
      ].buttonRollor_C.ChangeVal(val, graphPosNoScaleTable_C);

      //** Set overlapCiffer = false => not stuck in true mode
      nodeSystem.nodeArray[tables.nodeSupport].nodeSupportArray[
        tables.support
      ].buttonRollor_C.overlapCiffer = false;
    }

    //** LoadTable **
    if (tables.rowOverlapLoad >= 0) {
      let graphPosNoScaleTable_Load =
        nodeSystem.nodeArray[tables.nodeLoad].nodeLoadArray[tables.load]
          .graphPosNoScaleTable_Load;

      nodeSystem.nodeArray[tables.nodeLoad].nodeLoadArray[
        tables.load
      ].buttonRollor_load.ChangeVal(val, graphPosNoScaleTable_Load);

      //** Set overlapCiffer = false => not stuck in true mode
      nodeSystem.nodeArray[tables.nodeLoad].nodeLoadArray[
        tables.load
      ].buttonRollor_load.overlapCiffer = false;
    }
  }
}
//*****ZOOM*****

//*****PAN*****
function mouseDragged() {
  if (mouseButton === LEFT && !movingObject) {
    T.x += mouseX - startPan.x;
    T.y += mouseY - startPan.y;

    startPan.x = mouseX;
    startPan.y = mouseY;
  }
}
//*****PAN*****
