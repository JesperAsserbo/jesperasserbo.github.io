//** for each node fill in stiffnessMatrix global

class NodeSystem {
  constructor() {
    this.nodeArray = [];
    this.overlapNode = false;
    this.overlapNodeID = null;
    this.overlappedNodePosInArray = null;
    this.logNodeForElement = false;

    this.tempNodeArray = [];
    this.overlapTempNode = false;
    this.overlapTempNodeID = null;
    this.overlappedTempNodePosInArray = null;
    this.logTempNodeForElement = false;

    //** Overlapped supportFixPoint
    this.supportNodeOverlap = null;
    this.supportNumber = null;

    //** supportsInTotal
    this.supportsInTotal = 0;

    //** Overlapped loadFixPoint
    this.loadsInTotal = 0;
    this.loadNodeOverlap = null;
    this.loadNumber = null;

    //** Array for create element
    this.tempNodeCreateElement = [];
  }

  UpdateNodeID() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].ID = i;
      // console.log("nodeSystem line 42 Node " + i)
    }

    // noprotect
    for (let i = 0; i < this.tempNodeArray.length; i++) {
      this.tempNodeArray[i].ID = i;
      //console.log("nodeSystem line 42 TempNode " + i)
    }
  }

  ResetTestLoadVariable() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      if (this.nodeArray[i].testLoadExist) {
        this.nodeArray[i].nodeLoadArray = [];
        this.nodeArray[i].testLoadExist = false;
      }
    }
  }

  //** chatGPT
  AdjustGlobal_C() {
    if (!buttonRollor_C.overlapCiffer || !testGlobal_C) return;

    let value = buttonRollor_C.ReadValue();

    // noprotect
    for (let node of this.nodeArray) {
      if (!node.supportExist) continue;

      // noprotect
      for (let support of node.nodeSupportArray) {
        support.C = value * 1000;
        support.buttonRollor_C.SetValue(value);
      }
    }
  }
  AdjustGlobal_P() {
    if (!buttonRollor_P.overlapCiffer || !testGlobal_P) return;

    let value = buttonRollor_P.ReadValue();

    // noprotect
    for (let node of this.nodeArray) {
      if (!node.loadExist) continue;

      // noprotect
      for (let load of node.nodeLoadArray) {
        load.load = value * 1000;
        load.buttonRollor_load.SetValue(value);
      }
    }
  }

  CountSupportsInTotal() {
    //**CountSupports
    this.supportsInTotal = 0;
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.supportsInTotal += nodeSystem.nodeArray[i].nodeSupportArray.length;

      //** set supportExist
      if (nodeSystem.nodeArray[i].nodeSupportArray.length > 0)
        nodeSystem.nodeArray[i].supportExist = true;
      else nodeSystem.nodeArray[i].supportExist = false;
    }
  }
  CountLoadsInTotal() {
    //**CountSupports
    this.loadsInTotal = 0;
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.loadsInTotal += nodeSystem.nodeArray[i].nodeLoadArray.length;

      //** set supportExist
      if (nodeSystem.nodeArray[i].nodeLoadArray.length > 0)
        nodeSystem.nodeArray[i].loadExist = true;
      else nodeSystem.nodeArray[i].loadExist = false;
    }
  }
  ConnectingTrusses(nodeNumber) {
    let connectingTrusses = [];
    {
      // noprotect
      for (let i = 0; i < elementSystem.elementArray.length; i++) {
        if (elementSystem.elementArray[i].startNode.ID == nodeNumber)
          connectingTrusses.push(elementSystem.elementArray[i].id);
        if (elementSystem.elementArray[i].endNode.ID == nodeNumber)
          connectingTrusses.push(elementSystem.elementArray[i].id);
      }
      //console.log("nodeSystem line 41 - connectingTrusses " + connectingTrusses)

      return connectingTrusses;
    }
  }

  //** ChatGPT
  HighLigthElementAdd() {
    //console.log("HighLigth element add - NodeSystem line 52");
    // noprotect
    for (let i = 0; i < this.tempNodeArray.length; i++) {
      this.tempNodeArray[i].HighLigthElementAdd();
    }

    //** No node selected: highlight all nodes
    if (this.tempNodeCreateElement.length == 0) {
      // noprotect
      for (let node of this.nodeArray) {
        node.HighLigthElementAdd();
      }

      // noprotect
      for (let node of this.tempNodeArray) {
        node.HighLigthElementAdd();
      }
      return;
    }

    //** One node selected
    if (this.tempNodeCreateElement.length == 1) {
      let nodeID = this.tempNodeCreateElement[0][1].ID;
      let connectingTrusses = this.ConnectingTrusses(nodeID);

      //** Find IDs of connected nodes
      let connectedNodeIDs = [];

      // noprotect
      for (let i of connectingTrusses) {
        let element = elementSystem.elementArray[i];

        connectedNodeIDs.push(element.startNode.ID);
        connectedNodeIDs.push(element.endNode.ID);
      }

      //** Highlight nodes not connected to selected node
      // noprotect
      for (let node of this.nodeArray) {
        if (node.ID != nodeID && !connectedNodeIDs.includes(node.ID)) {
          node.HighLigthElementAdd();
        }
      }
    }
  }
  HighLigthNodeDelete() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].HighLigthNodeDelete();
    }

    // noprotect
    for (let i = 0; i < this.tempNodeArray.length; i++) {
      this.tempNodeArray[i].HighLigthNodeDelete();
    }
  }
  HighLigthNodeAddSupport() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].HighLigthNodeAddSupport();
    }
  }

  HighLigthNodeAddLoad() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].HighLigthNodeAddLoad();
    }
  }

  //** Display
  DisplayNodeID() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].DisplayNodeID();
    }
  }
  NodeDef(matrix) {
    //if (button_Def.state == -1) return;

    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].posDef.x = matrix[2 * i][0];
      this.nodeArray[i].posDef.y = matrix[2 * i + 1][0];
    }
  }
  DisplayNodeDef() {
    if (button_Def.state == -1) return;
    let scaleDef = 10 / buttonRollor_scaleDef.ReadValue();

    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      push();
      let x = this.nodeArray[i].pos.x + scaleDef * this.nodeArray[i].posDef.x;
      let y = this.nodeArray[i].pos.y + scaleDef * this.nodeArray[i].posDef.y;
      fill(255, 0, 0, 200);
      circle(x, y, 10);
      pop();

      //console.log(this.nodeArray[i].posDef)
    }
  }
  DisplayTempNode() {
    if (!nodeSystem.tempNodeArray.length) return;
    // noprotect
    for (let i = 0; i < this.tempNodeArray.length; i++) {
      this.tempNodeArray[i].DisplayTempNode();
      /*
      push();
      stroke(0);
      textSize(24);
      text(i, this.tempNodeArray[i].pos.x, this.tempNodeArray[i].pos.y);
      pop();
      */
    }
  }
  DisplayNodeSupport() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].DisplayNodeSupport();
    }
  }
  DisplayNodeLoad() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].DisplayNodeLoad();
    }
  }

  DisplaySupportReaction() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].DisplaySupportReaction();
    }
  }

  DisplayLoadValue() {
    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      this.nodeArray[i].DisplayLoadValue();
    }
  }

  //** test if Overlap support Fixpoint
  //** called from sketch
  OverlapNodeSupportFixpoint(pos) {
    if (loadFixPointLogged) return; //** cant overlap load and support at same time

    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      if (this.nodeArray[i].nodeSupportArray.length > 0) {
        //** support [overlap true/false, nodeNumber, supportNumber]
        let support = this.nodeArray[i].OverlapNodeSupportFixpoint(pos);

        if (support[0] == true) {
          this.supportNodeOverlap = support[1]; //** nodeNumber
          this.supportNumber = support[2]; //** supportNumber in node

          if (mouseIsPressed) {
            supportFixPointLogged = true;
            supportNodeLogged = this.supportNodeOverlap;
            supportNumberLogged = this.supportNumber;
          }

          break;
        } else {
          this.supportNodeOverlap = null;
          this.supportNumber = null;
        }
      }
    }
  }

  //** test if Overlap load Fixpoint
  //** called from sketch
  OverlapNodeLoadFixpoint(pos) {
    if (supportFixPointLogged) return; //** cant overlap load and support at same time

    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      if (this.nodeArray[i].nodeLoadArray.length > 0) {
        //** load [overlap true/false, nodeNumber, supportNumber]
        let load = this.nodeArray[i].OverlapNodeLoadFixpoint(pos);

        if (load[0] == true) {
          this.loadNodeOverlap = load[1]; //** nodeNumber
          this.loadNumber = load[2]; //** supportNumber in node

          if (mouseIsPressed) {
            loadFixPointLogged = true;
            loadNodeLogged = this.loadNodeOverlap;
            loadNumberLogged = this.loadNumber;
          }

          break;
        } else {
          this.loadNodeOverlap = null;
          this.loadNumber = null;
        }
      }
    }
  }

  //** test if log Node
  OverlapNodeTest(pos) {
    if (logNode) return; //** Do not test if already node logged
    if (logTempNode && button_Element_Add == -1) return; //** Do not test if already nodeTemp logged except if try to make element

    // noprotect
    for (let i = 0; i < this.nodeArray.length; i++) {
      let distFromMousePosToNode = dist(
        pos.x,
        pos.y,
        this.nodeArray[i].pos.x,
        this.nodeArray[i].pos.y
      );

      if (distFromMousePosToNode < 20) {
        this.overlapNode = true;
        this.overlapNodeID = this.nodeArray[i].ID;
        this.overlappedNodePosInArray = i;
        if (mouseIsPressed) {
          logNode = true;
          logNodePosInArray = i;
          this.logNodeForElement = true;
        } // only set to false if in mouseReleased
        break;
      } else {
        this.overlapNode = false;
        this.overlapNodeID = null;
        this.overlappedNodePosInArray = null;
      }
    }
  }
  HighligthNodeOverlap() {
    if (this.overlapNodeID == null) return;

    push();
    fill(0, 0, 0, 100);
    if (logNode) fill(0, 255, 0, 100);

    noStroke();
    let x = this.nodeArray[this.overlapNodeID].pos.x;
    let y = this.nodeArray[this.overlapNodeID].pos.y;

    circle(x, y, 20);
    pop();
  }

  OverlapTempNodeTest(pos) {
    if (this.tempNodeArray.length == 0) return;
    if (logTempNode) return; //** Do not test if already nodeTemp logged
    if (logNode && button_Element_Add == -1) return; //** Do not test if already node logged except if try to make element

    // noprotect
    for (let i = 0; i < this.tempNodeArray.length; i++) {
      let distFromMousePosToNode = dist(
        pos.x,
        pos.y,
        this.tempNodeArray[i].pos.x,
        this.tempNodeArray[i].pos.y
      );

      if (distFromMousePosToNode < 20) {
        this.overlapTempNode = true;
        this.overlapTempNodeID = this.tempNodeArray[i].ID;
        this.overlappedTempNodePosInArray = i;

        if (mouseIsPressed) {
          logTempNode = true;
          logTempNodePosInArray = i;
          this.logTempNodeForElement = true;
        } // only set to false if in mouseReleased
        break;
      } else {
        this.overlapTempNode = false;
        this.overlapTempNodeID = null;
        this.overlappedTempNodePosInArray = null;
      }
    }
  }

  //** Test Overlap for CreateElement
  OverlapNodeTestForCreateElement(pos) {
    if (!mouseIsPressed || !oneTime) return;

    // noprotect
    for (let node of this.nodeArray) {
      if (dist(pos.x, pos.y, node.pos.x, node.pos.y) >= 20) continue;

      if (this.tempNodeCreateElement.length == 0) {
        this.tempNodeCreateElement.push(["Node", node]);
      } else if (
        this.tempNodeCreateElement.length == 1 &&
        dist(
          this.tempNodeCreateElement[0][1].pos.x,
          this.tempNodeCreateElement[0][1].pos.y,
          pos.x,
          pos.y
        ) > 20
      ) {
        this.tempNodeCreateElement.push(["Node", node]);
      }

      oneTime = false;
      return;
    }
  }

  //** Test Overlap for CreateElement
  OverlapTempNodeTestForCreateElement(pos) {
    if (!mouseIsPressed || !oneTime) return;

    // noprotect
    for (let node of this.tempNodeArray) {
      if (dist(pos.x, pos.y, node.pos.x, node.pos.y) >= 20) continue;

      if (this.tempNodeCreateElement.length == 0) {
        this.tempNodeCreateElement.push(["TempNode", node]);
      } else if (
        this.tempNodeCreateElement.length == 1 &&
        dist(
          this.tempNodeCreateElement[0][1].pos.x,
          this.tempNodeCreateElement[0][1].pos.y,
          pos.x,
          pos.y
        ) > 20
      ) {
        this.tempNodeCreateElement.push(["TempNode", node]);
      }

      oneTime = false;
      return;
    }
  }

  //** Test if element already exists between 2 nodes
  //** returns true if find element otherwise return false.
  //** Used in changeSystem to create element
  ElementExists(node1, node2) {
    return elementSystem.elementArray.some(
      (element) =>
        (element.startNode.ID == node1.ID && element.endNode.ID == node2.ID) ||
        (element.startNode.ID == node2.ID && element.endNode.ID == node1.ID)
    );
  }

  BubbleSortLoad(array) {
    // noprotect
    for (let i = array.length - 1; i > 0; i--) {
      // noprotect
      for (let j = 0; j < i; j++) {
        if (array[j].ID > array[j + 1].ID) {
          // swap
          let temp = array[j];
          array[j] = array[j + 1];
          array[j + 1] = temp;
        }
      }
    }
  }
}
