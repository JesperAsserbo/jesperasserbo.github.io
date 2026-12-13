//** create nodesystem where each node contain rods that have node
//** for each node fill in stiffnessMatrix global

class ElementSystem {
  constructor() {
    this.elementArray = [];
    this.overlapElement = false;
    this.elementCenterOverlap = null; //** elementNumber to delete

    this.forceMax = 0;
    this.forceMaxElement = -1;
    this.forceMin = 0;
    this.forceMinElement = -1;

    this.tempElementArray = [];
  }

  //** Display Element
  DisplayElement() {
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      this.elementArray[i].DisplayElement();
    }
  }

  //** Display ElementDef
  DisplayElementDef() {
    if (button_Def.state == -1) return;
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      this.elementArray[i].DisplayElementDef();
    }
  }

  DisplayStiffness_EA(){
    if (button_Stiffness_EA.state == -1) return;

    //** Find EAmax
    let EA_max = 0;
    // noprotect
        for (let i = 0; i < this.elementArray.length; i++) {
      if (this.elementArray[i].EA > EA_max) EA_max = this.elementArray[i].EA ;
    }

    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      this.elementArray[i].DisplayStiffness_EA(EA_max);
    }
  }

  //** UpdateElementID
  UpdateID() {
    //** ElementID
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      this.elementArray[i].id = i;
    }
  }

  //** Display
  DisplayElementID() {
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      this.elementArray[i].DisplayElementID();
    }
  }

  DataUpdate() {
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      this.elementArray[i].DataUpdate();
    }
  }

  AdjustGlobal_E() {
    if (buttonRollor_E.overlapCiffer && testGlobal_E) {
      //** testGlobal_E controlled in mouseWheel.

      let value = buttonRollor_E.ReadValue();
      // noprotect
      for (let i = 0; i < this.elementArray.length; i++) {
        this.elementArray[i].E = value * 1000;
        this.elementArray[i].buttonRollor_E.SetValue(value);
      }
    }
  }

    AdjustGlobal_A() {
    if (buttonRollor_A.overlapCiffer && testGlobal_A) {
      //** testGlobal_E controlled in mouseWheel.

      let value = buttonRollor_A.ReadValue();
      // noprotect
      for (let i = 0; i < this.elementArray.length; i++) {
        this.elementArray[i].A = value * 1000;
        this.elementArray[i].buttonRollor_A.SetValue(value);
      }
    }
  }

  //** used in changeSystem.DeleteElement(pos)
  OverlapElement(pos) {
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      if (this.elementArray[i].OverlapElement(pos) != null && mouseIsPressed) {
        this.elementCenterOverlap = this.elementArray[i].OverlapElement(pos);
      } //else this.elementCenterOverlap = null;
      this.elementArray[i].HighLigthElement();
    }

  }

    OverlapElementCenter(pos) {
    // noprotect
      
    for (let i = 0; i < this.elementArray.length; i++) {
      if (this.elementArray[i].OverlapElement(pos) != null ) {
        this.elementCenterOverlap = this.elementArray[i].OverlapElement(pos);
        break;
      } else this.elementCenterOverlap = null;
    
    }

  }

  UpdateNormalForce() {
    // noprotect
    for (let i = 0; i < this.elementArray.length; i++) {
      let u11 = this.elementArray[i].startNode.posDef.x;
      let u12 = this.elementArray[i].startNode.posDef.y;
      let u21 = this.elementArray[i].endNode.posDef.x;
      let u22 = this.elementArray[i].endNode.posDef.y;
      let k = this.elementArray[i].springStiffness;
      let c = this.elementArray[i].cos;
      let s = this.elementArray[i].sin;
      this.elementArray[i].N = k * (-u11 * c - u12 * s + u21 * c + u22 * s);
      //console.log("element " + i + " Force " + this.elementArray[i].N )
    }
  }

  DisplayElementColor() {
    if(button_ForceColor.state == -1) return;
    this.forceMax = 0;
    this.forceMin = 0;
    let recordMaxElementForce = 0;
    // noprotect
    for (let i = 0, length = this.elementArray.length; i < length; i++) {
      if (this.elementArray[i].N > 0 && this.elementArray[i].N > this.forceMax)
      {this.forceMax = this.elementArray[i].N;
      this.forceMaxElement = i}
      if (this.elementArray[i].N < 0 && this.elementArray[i].N < this.forceMin)
      {this.forceMin = this.elementArray[i].N;
      this.forceMinElement = i}
    }

    recordMaxElementForce = max(this.forceMax, abs(this.forceMin));

    //Color
    let R = 0;
    let G = 0;
    let B = 0;
    push();
    // noprotect
    for (let i = 0, length = this.elementArray.length; i < length; i++) {
      let elementForceColor = abs(this.elementArray[i].N);
      let temp = elementForceColor / recordMaxElementForce;

      //springColer
      if (this.elementArray[i].N < 0) {
        R = 255 * (1 - 0.1 * temp);
        G = 255 * (1 - temp);
        B = 255 * (1 - temp);
        //console.log("compression called: R " + R + " G " + G + " B " + B);
        //console.log("comperssion " + temp);
      }

      if (this.elementArray[i].N > 0) {
        R = 255 * (1 - temp);
        G = 255 * (1 - temp);
        B = 255 * (1 - 0.1 * temp);
        //console.log("tension " + this.elementArray[i].N);
      }

      //StrokeWeight mellem 1 og 10
      let strokeWeightDisplay =
        (20 / recordMaxElementForce) * elementForceColor * 1 + 3; //minimum 3 pixels

      //Når Force < 2% er farve grå
      if (temp < 0.02) {
        stroke(255, 100);
        strokeWeight(1);
      } else {
        strokeWeight(strokeWeightDisplay);
        stroke(color(R, G, B, 150));
      }

      line(
        this.elementArray[i].startNode.pos.x,
        this.elementArray[i].startNode.pos.y,
        this.elementArray[i].endNode.pos.x,
        this.elementArray[i].endNode.pos.y
      );
    }
    pop();
  }


  
  DisplayElementForceOnGraph() {
    if(button_ForceColor.state == -1) return;
    push();
    textAlign(CENTER, CENTER);
    textSize(20);
    // noprotect
    for (let i = 0, length = this.elementArray.length; i < length; i++) {
      //**Background
      noStroke();
      fill(255);
      rect(
        this.elementArray[i].centerPos.x - 25,
        this.elementArray[i].centerPos.y - 36.5,
        50,
        20
      );

      let force = 0;
      force = this.elementArray[i].N / 1000;

      if (Number.isNaN(force)) {
        force = nf(0.0, 0, 2);
        fill(0, 0, 0);
      } else if (abs(force) < 0.005) {
        force = nf(0.0, 0, 2);
        fill(0, 0, 0);
      } else if (this.elementArray[i].N < 0) fill(255, 0, 0);
      else if (this.elementArray[i].N > 0) fill(0, 0, 255);
      else fill(0);
      stroke(0);
      text(
        nf(round(force, 2), 0, 2),
        this.elementArray[i].centerPos.x,
        this.elementArray[i].centerPos.y - 25
      );
    }
    pop();
  }
}


