//** To Do
//** show helpLines from line 990 & line 495 & line 443
//** StrutAndTie Add itteration med closestIntersection if struts left
//** this.DrawTie(node, element) last in class

class StrutAndTie {
  constructor(insertPointX, insertPointY) {
    this.nodeTrussArray = [];
    this.strut_Thickness = 100; //** 100 mm
    this.strut_StressLimit = 1; //** 5 Mpa

    this.scaleTie = 1;
  }

  StrutAndTieCalculate() {
    if (button_StrutAndTie.state == -1) return;

    //** Update ButtonRollor
    this.strut_Thickness = buttonRollor_strut_Thickness.ReadValue();
    this.strut_StressLimit = buttonRollor_strut_StressLimit.ReadValue();

    //** Calculate
    let a=millis();
        
    // noprotect
    for (let i = 0; i < nodeSystem.nodeArray.length; i++) {
      this.DisplayForceMap(nodeSystem.nodeArray[i]);
    }
    
   

    //** Draw
    this.StrutAndTieDisplay();
  }

  StrutAndTieDisplay() {
    let struts = [];
    let struts_node1 = [];
    let struts_node2 = [];

    //** itterate over each node * START
    // noprotect
    for (let node = 0; node < nodeSystem.nodeArray.length; node++) {
      struts = nodeSystem.nodeArray[node].struts;

      //** itterate over each strut in node
      //** elemetID = -1 => combined strut / connection triangle
      //if(struts.length  < 3) return
      // noprotect
      for (let i = 0; i < struts.length - 1; i++) {
        let strut1 = struts[i];
        if (strut1.elementID != -1) continue;

        // noprotect
        for (let j = i + 1; j < struts.length; j++) {
          let strut2 = struts[j];
          if (strut2.elementID != -1) continue;

          let c1 = strut1.connection;
          let c2 = strut2.connection;

          let points1 = [c1.intersection, c1.p1, c1.p2];
          let points2 = [c2.intersection, c2.p1, c2.p2];

          let best = this.FindParallelConnectionPoints(points1, points2);

          if (best) {
            this.DrawCombinedStrutArea(best.p1, best.p2, best.p3, best.p4);
            break;
          }
        }
      }
    } //** itterate over each node * END

    //** Draw struts between nodes
    //** Draw struts between connected nodes using element array

    // noprotect
    for (let i = 0; i < elementSystem.elementArray.length; i++) {
      let element = elementSystem.elementArray[i];

      //** Only compression elements (struts)
      if (element.N > 0) continue;

      //** Get start and end nodes
      let node1 = nodeSystem.nodeArray[element.startNode.ID];
      let node2 = nodeSystem.nodeArray[element.endNode.ID];

      if (!node1 || !node2) continue;

      //** Find combined struts belonging to each node
      struts_node1 = node1.struts;
      struts_node2 = node2.struts;

      // noprotect
      for (let j = 0; j < struts_node1.length; j++) {
        let strut1 = struts_node1[j];

        if (strut1.elementID != -1) continue;
        if (!strut1.connection) continue;

        //** Check that combined strut belongs to node1
        if (strut1.nodeID != element.startNode.ID) continue;

        // noprotect
        for (let k = 0; k < struts_node2.length; k++) {
          let strut2 = struts_node2[k];

          if (strut2.elementID != -1) continue;
          if (!strut2.connection) continue;

          //** Check that combined strut belongs to node2
          if (strut2.nodeID != element.endNode.ID) continue;

          //** Connection triangle points
          let c1 = strut1.connection;
          let c2 = strut2.connection;

          let points1 = [c1.intersection, c1.p1, c1.p2];
          let points2 = [c2.intersection, c2.p1, c2.p2];

          //** Find parallel connection sides
          //let best = this.FindParallelConnectionPointsBetweenNodes(points1, points2);

          let best = this.FindParallelConnectionPointsBetweenNodes(
            points1,
            points2,
            element.startNode.pos,
            element.endNode.pos
          );

          if (best) {
            this.DrawCombinedStrutArea(best.p1, best.p2, best.p3, best.p4);

            break;
          }
        }
      }
    }
  }

  //** Strut between nodes
  FindParallelConnectionPointsBetweenNodes(points1, points2, start, end) {
    let best = null;
    let minError = Infinity;
    let tolerance = 0.0001;

    // Element direction
    let ex = end.x - start.x;
    let ey = end.y - start.y;

    let EL = sqrt(ex * ex + ey * ey);
    if (EL < tolerance) return null;

    // noprotect
    for (let i = 0; i < 3; i++) {
      // noprotect
      for (let j = 0; j < 3; j++) {
        let a = points1[i];
        let b = points2[j];

        if (!a || !b) continue;

        // noprotect
        for (let k = 0; k < 3; k++) {
          if (k == i) continue;

          // noprotect
          for (let l = 0; l < 3; l++) {
            if (l == j) continue;

            let c = points1[k];
            let d = points2[l];

            if (!c || !d) continue;

            // Side 1: a -> b
            let dx1 = b.x - a.x;
            let dy1 = b.y - a.y;

            // Opposite side: c -> d
            let dx2 = d.x - c.x;
            let dy2 = d.y - c.y;

            let L1 = sqrt(dx1 * dx1 + dy1 * dy1);
            let L2 = sqrt(dx2 * dx2 + dy2 * dy2);

            if (L1 < tolerance || L2 < tolerance) continue;

            // 1. First pair of opposite sides must be parallel
            let error1 = abs(dx1 * dy2 - dy1 * dx2) / (L1 * L2);

            if (error1 > tolerance) continue;

            // 2. Connecting side must be parallel to element
            let elementError = abs(dx1 * ey - dy1 * ex) / (L1 * EL);

            if (elementError > tolerance) continue;

            // Other two sides:
            // Side 3: b -> d
            // Side 4: a -> c
            let dx3 = d.x - b.x;
            let dy3 = d.y - b.y;

            let dx4 = c.x - a.x;
            let dy4 = c.y - a.y;

            let L3 = sqrt(dx3 * dx3 + dy3 * dy3);
            let L4 = sqrt(dx4 * dx4 + dy4 * dy4);

            if (L3 < tolerance || L4 < tolerance) continue;

            // 3. Second pair of opposite sides must be parallel
            let error2 = abs(dx3 * dy4 - dy3 * dx4) / (L3 * L4);

            if (error2 > tolerance) continue;

            // 4. Adjacent sides must be perpendicular
            let perpendicularError = abs(dx1 * dx3 + dy1 * dy3) / (L1 * L3);

            if (perpendicularError > tolerance) continue;

            // Distance between parallel sides
            let distance = abs(dx1 * (c.y - a.y) - dy1 * (c.x - a.x)) / L1;

            if (distance < tolerance) continue;

            // Find best match
            let totalError =
              error1 + error2 + perpendicularError + elementError;

            if (totalError < minError) {
              minError = totalError;

              best = {
                p1: a,
                p2: b,
                p3: d,
                p4: c,
                angleError: error1,
                secondAngleError: error2,
                perpendicularError: perpendicularError,
                elementError: elementError,
                distance: distance,
              };
            }
          }
        }
      }
    }

    return best;
  }

  //** Strut inside node
  FindParallelConnectionPoints(points1, points2) {
    let best = null;
    let minAngle = Infinity;
    let tolerance = 0.0001;

    // noprotect
    for (let i = 0; i < 3; i++) {
      // noprotect
      for (let j = 0; j < 3; j++) {
        let a = points1[i];
        let b = points2[j];

        // noprotect
        for (let k = 0; k < 3; k++) {
          if (k == i) continue;

          // noprotect
          for (let l = 0; l < 3; l++) {
            if (l == j) continue;

            let c = points1[k];
            let d = points2[l];

            // Direction of first connecting line
            let dx1 = b.x - a.x;
            let dy1 = b.y - a.y;

            // Direction of second connecting line
            let dx2 = d.x - c.x;
            let dy2 = d.y - c.y;

            let L1 = sqrt(dx1 * dx1 + dy1 * dy1);
            let L2 = sqrt(dx2 * dx2 + dy2 * dy2);

            if (L1 < tolerance || L2 < tolerance) continue;

            // Parallelism check
            let cross = abs(dx1 * dy2 - dy1 * dx2);
            let angleError = cross / (L1 * L2);

            if (angleError > tolerance) continue;

            // Distance between the parallel lines
            let distance = abs(dx1 * (c.y - a.y) - dy1 * (c.x - a.x)) / L1;

            // Avoid zero-width rectangles
            if (distance < tolerance) continue;

            // Prefer the most parallel combination
            if (angleError < minAngle) {
              minAngle = angleError;

              best = {
                p1: a,
                p2: b,
                p3: d,
                p4: c,
                angleError: angleError,
                distance: distance,
              };
            }
          }
        }
      }
    }

    return best;
  }

  DrawCombinedStrutArea(p1, p2, p3, p4) {
    push();

    fill(255, 0, 0, 50);
    stroke(255, 0, 0);
    strokeWeight(1);

    beginShape();
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
    vertex(p3.x, p3.y);
    vertex(p4.x, p4.y);
    endShape(CLOSE);

    pop();
  }

  DisplayForceMap(node) {
    let connectedTrusses = nodeSystem.ConnectingTrusses(node.ID);
    nodeSystem.nodeArray[node.ID].struts = [];

    let struts = [];

    /*
    let connectedTrusses = nodeSystem.ConnectingTrusses(node.ID);
    let struts = [];

    //** create Array in node that contain struts and strutsCombined
    nodeSystem.nodeArray[node.ID].struts = [];
*/
    //if(node.ID == 4 ) console.log("*********** connectedTrusses " + connectedTrusses)

    //*********************
    //** ElementForces ****
    //*********************
    // noprotect
    for (let id of connectedTrusses) {
      let element = elementSystem.elementArray[id];

      // Skip elements with negligible force
      if (abs(element.N) < 0.001) continue;

      if (element.N < 0) {
        // Compression – Strut
        let strut = this.GetStrutData(node, element, false);
        if (strut != null) struts.push(strut);
      } else {
        // Tension – Fictive strut (reversed)
        let strut = this.GetStrutData(node, element, true);
        if (strut != null) struts.push(strut);
      }
    }

    //console.log("struts element " + struts.length);

    //*********************
    //** SupportElements **
    //*********************
    let support = nodeSystem.nodeArray[node.ID].nodeSupportArray;

    // noprotect
    for (let s of support) {
      let supportElement = s.GetSupportElement();

      if (supportElement == null) continue;
      if (supportElement.N < 0) {
        let strut = this.GetStrutData(
          node,
          supportElement,
          supportElement.isTie
        );
        if (strut != null) struts.push(strut);
      } else if (supportElement.N > 0) {
        let strut = this.GetStrutData(
          node,
          supportElement,
          supportElement.isTie
        );
        if (strut != null) struts.push(strut);
      }
    }

    //console.log("struts support " + struts.length);

    //*********************
    //** LoadElements *****
    //*********************
    let load = nodeSystem.nodeArray[node.ID].nodeLoadArray;

    // noprotect
    for (let l of load) {
      let loadElement = l.GetLoadElement();

      if (loadElement == null || loadElement.length == 0) continue;

      // Skip loads with negligible force
      if (abs(loadElement.N) < 0.01) continue;

      let strut = this.GetStrutData(node, loadElement, loadElement.isTie);
      if (strut != null) struts.push(strut);
    }

    //console.log("struts load " + struts.length);
    //console.log("Line 407 Node " + node.ID + " strut length " + struts.length);

    // Skip nodes with only one connected element and < 2 supports
    if (struts.length <= 2) return;

    //*****************************************
    //** Find furthestIntersection from node **
    //*****************************************
    let intersection = this.FindIntersectionFurthestFromNode(node, struts);

    //console.log("StrutAndTie Line 85 " + node.ID + " " + intersection.strut1)
    //** Draw Intersection

    if (intersection) {
     //circle(intersection.x, intersection.y, 10);
    }

    /*
    //** Check struts
    for (let i = 0; i < struts.length; i++) {
      console.log("Line 407 Node " + node.ID + " strut i: " + i + " " + struts[i]);
    }
    */

    //console.log("Line 407 Node " + node.ID + " strut length " + struts.length);

    //*****************************************
    //** Draw combined strut **
    //*****************************************
    if (intersection) {
      let combinedStrut = this.CreateCombinedStrut(
        node,
        intersection.strut1,
        intersection.strut2
      );
      struts.push(combinedStrut);

      nodeSystem.nodeArray[node.ID].struts.push(intersection.strut1);
      nodeSystem.nodeArray[node.ID].struts.push(intersection.strut2);
      nodeSystem.nodeArray[node.ID].struts.push(combinedStrut);
    }

    /*
    //** Check struts
    for (let i = 0; i < struts.length; i++) {
      console.log("Node " + node.ID + " strut i: " + i + " " + struts[i]);
    }
    */

    //*****************************************
    //** Find closetstIntersection from combinedIntersection **
    //*****************************************
    let intersectionClosest = null;

    if (intersection) {
      intersectionClosest = this.FindIntersectionClosestToPoint(
        intersection,
        struts
      );
    }

    if (intersectionClosest) {
      //** Draw Intersection

      push();
      fill(255, 0, 0, 100);
      //circle(intersectionClosest.x, intersectionClosest.y, 20);
      pop();

      //** Strut Connection
      this.DrawStrutConnection(
        node,
        intersectionClosest.strut1,
        intersectionClosest.strut2
      );

      let combinedStrut = this.CreateCombinedStrut(
        node,
        intersectionClosest.strut1,
        intersectionClosest.strut2
      );
      struts.push(combinedStrut);

      nodeSystem.nodeArray[node.ID].struts.push(intersectionClosest.strut1);
      nodeSystem.nodeArray[node.ID].struts.push(intersectionClosest.strut2);
      nodeSystem.nodeArray[node.ID].struts.push(combinedStrut);
    }

    //if(intersection) console.log("StrutAndTie Line 106 " + node.ID + " " + nodeSystem.nodeArray[node.ID].struts[1].plus.x1)

    //*********************
    //** DRAW *************
    //*********************
    if (struts.length == 1) {
      //this.DrawSingleStrut(struts[0]);
    } else if (nodeSystem.nodeArray[node.ID].struts.length >= 2) {
      //this.DrawStrutGroup(node, struts);

      this.DrawStrutGroup(
        node,
        nodeSystem.nodeArray[node.ID].struts[0],
        nodeSystem.nodeArray[node.ID].struts[1]
      );

      //this.DrawStrutGroup(node, nodeSystem.nodeArray[node.ID].struts[1],nodeSystem.nodeArray[node.ID].struts[2]);
    }

    /*
           //** Check struts
      for (let i = 0; i < struts.length; i++) {
        console.log("line 508.... Node " + node.ID + " strut i: " + i + " " + struts[i].nodeID);
      }
      */

    //** Used to calculate when only 2 struts incl. load- and supportstrut => can change 'live'
    if (struts.length < 2) nodeSystem.nodeArray[node.ID].struts = [];
  }

  //** 2 **
  GetStrutData(node, element, reverse) {
    let x1 = node.pos.x;
    let y1 = node.pos.y;

    // Find opposite end of element
    let startIsNode =
      dist(x1, y1, element.startPos.x, element.startPos.y) <
      dist(x1, y1, element.endPos.x, element.endPos.y);

    let endPos = startIsNode ? element.endPos : element.startPos;

    // Reverse direction for fictive strut (tie)
    if (reverse) {
      endPos = {
        x: 2 * x1 - endPos.x,
        y: 2 * y1 - endPos.y,
      };
    }

    // Element direction
    let dx = endPos.x - x1;
    let dy = endPos.y - y1;

    let L = sqrt(dx * dx + dy * dy);

    if (L == 0) return null;

    // Unit normal vector
    let nx = -dy / L;
    let ny = dx / L;

    // Half width
    //let a = 1;
    //a = abs(element.N / 1000) * this.strut_StressLimit;

    this.strut_Width =
      abs(element.N) / (this.strut_StressLimit * this.strut_Thickness);

    // Half width
    let a = 1;
    a = this.strut_Width / 2;

    // console.log("line 535 elementID " + element.id )

    //** strut object
    return {
      elementID: element.id,
      isTie: reverse,

      x1: x1,
      y1: y1,
      x2: endPos.x,
      y2: endPos.y,

      angle: atan2(dy, dx),
      force: abs(element.N / 1), //** used in combined strut

      // Minus line
      minus: {
        x1: x1 - nx * a,
        y1: y1 - ny * a,
        x2: endPos.x - nx * a,
        y2: endPos.y - ny * a,
      },

      // Plus line
      plus: {
        x1: x1 + nx * a,
        y1: y1 + ny * a,
        x2: endPos.x + nx * a,
        y2: endPos.y + ny * a,
      },
    };
  }
  ExtendHelpLine(line, extension) {
    let dx = line.x2 - line.x1;
    let dy = line.y2 - line.y1;

    return {
      x1: line.x1 - dx * extension,
      y1: line.y1 - dy * extension,
      x2: line.x2 + dx * extension,
      y2: line.y2 + dy * extension,
    };
  }
  PerpendicularPoint(p, line) {
    let dx = line.x2 - line.x1;
    let dy = line.y2 - line.y1;

    let L2 = dx * dx + dy * dy;

    if (L2 == 0) return null;

    let t = ((p.x - line.x1) * dx + (p.y - line.y1) * dy) / L2;

    return {
      x: line.x1 + t * dx,
      y: line.y1 + t * dy,
    };
  }

  FindIntersectionFurthestFromNode(node, strutArray) {
    if (strutArray.length == 0) return;

    let furthest = null;
    let maxDistance = -1;

    let log_i = -1;
    let log_j = -1;

    // noprotect
    for (let i = 0; i < strutArray.length; i++) {
      // noprotect
      for (let j = i + 1; j < strutArray.length; j++) {
        let lines1 = [strutArray[i].minus, strutArray[i].plus];
        let lines2 = [strutArray[j].minus, strutArray[j].plus];

        // noprotect
        for (let l1 of lines1) {
          // noprotect
          for (let l2 of lines2) {
            let p = this.LineIntersection(l1, l2);
            if (!p) continue;

            let d = dist(node.pos.x, node.pos.y, p.x, p.y);

            if (d > maxDistance) {
              maxDistance = d;
              furthest = {
                x: p.x,
                y: p.y,
                distance: d,
                strut1: strutArray[i],
                strut2: strutArray[j],
                line1: l1,
                line2: l2,
              };

              log_i = i;
              log_j = j;
            }
          }
        }
      }
    }

    // console.log("before: " + strutArray);

    //** Delete element with highest index first (avoid shifting place)
    if (furthest) {
      if (log_i > log_j) {
        strutArray.splice(log_i, 1);
        strutArray.splice(log_j, 1);
      } else {
        strutArray.splice(log_j, 1);
        strutArray.splice(log_i, 1);
      }
    }

    //console.log("after: " + strutArray);
    //circle(furthest.x,furthest.y,100)

    return furthest;
  }

  CreateCombinedStrut(node, strut1, strut2) {
    //********************************
    //** Resultant force components **
    //********************************

    //** get intersection, p1 and p2 and stor in object Attribute
    let connection = this.StrutConnection(node, strut1, strut2);
    //console.log("** line 344 Connection " + connection.p1);

    let Fx =
      strut1.force * cos(strut1.angle) + strut2.force * cos(strut2.angle);

    let Fy =
      strut1.force * sin(strut1.angle) + strut2.force * sin(strut2.angle);

    let force = sqrt(Fx * Fx + Fy * Fy);

    if (force < 0.001) return null;

    // Resultant direction
    let angle = atan2(Fy, Fx);

    let dx = cos(angle);
    let dy = sin(angle);

    /*
     if(node.ID==1){
     // console.log( strut1  ) 
                // console.log( strut2  ) 
    //console.log("Strut 1 angle:", degrees(strut1.angle) + " " + strut1.angle) ;
//console.log("Strut 2 angle:", degrees(strut2.angle) + " " + strut2.angle);
//console.log("Resultant angle:", degrees(angle));

      // console.log("dx: " + dx + " dy: " + dy)
      
                  }
                  */

    //********************************
    //** Create new strut geometry  **
    //********************************

    let x1 = node.pos.x;
    let y1 = node.pos.y;

    let L =
      max(
        dist(strut1.x1, strut1.y1, strut1.x2, strut1.y2),
        dist(strut2.x1, strut2.y1, strut2.x2, strut2.y2)
      ) * 0.5;

    let x2 = x1 + dx * L;
    let y2 = y1 + dy * L;

    //console.log(force)
    //let a = force * this.strut_StressLimit;

    this.strut_Width =
      abs(force) / (this.strut_StressLimit * this.strut_Thickness);

    // Half width
    let a = 1;
    a = this.strut_Width / 2;
    //console.log(a)

    let nx = -dy;
    let ny = dx;

    let combinedStrut = {
      elementID: -1,
      isTie: strut1.isTie && strut2.isTie,

      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,

      angle: angle,
      force: force,

      minus: {
        x1: x1 - nx * a,
        y1: y1 - ny * a,
        x2: x2 - nx * a,
        y2: y2 - ny * a,
      },

      plus: {
        x1: x1 + nx * a,
        y1: y1 + ny * a,
        x2: x2 + nx * a,
        y2: y2 + ny * a,
      },

      connection: {
        intersection: connection.intersection.copy(),
        p1: connection.p1.copy(),
        p2: connection.p2.copy(),
      },

      nodeID: node.ID,
    };

    //********************************
    //** Draw combined strut        **
    //********************************

    //this.DrawSingleStrut(combinedStrut);
    return combinedStrut;
  }

  FindIntersectionClosestToPoint(point, strutArray) {
    if (!point || strutArray.length < 2) return null;

    let closest = null;
    let minDistance = Infinity;

    // noprotect
    for (let i = 0; i < strutArray.length; i++) {
      // noprotect
      for (let j = i + 1; j < strutArray.length; j++) {
        let lines1 = [strutArray[i].minus, strutArray[i].plus];
        let lines2 = [strutArray[j].minus, strutArray[j].plus];

        // noprotect
        for (let l1 of lines1) {
          // noprotect
          for (let l2 of lines2) {
            let p = this.LineIntersection(l1, l2);
            if (!p) continue;

            let d = dist(point.x, point.y, p.x, p.y);

            if (d < minDistance) {
              minDistance = d;

              closest = {
                x: p.x,
                y: p.y,
                distance: d,
                strut1: strutArray[i],
                strut2: strutArray[j],
                line1: l1,
                line2: l2,
              };
            }
          }
        }
      }
    }

    return closest;
  }

  //** 3 **
  DrawStrutGroup(node, strut1, strut2) {
    //** Draw individual struts
    /*
    for (let strut of struts) {
      this.DrawSingleStrut(strut1);
    }*/

    //this.DrawSingleStrut(strut1);
    //this.DrawSingleStrut(strut2);

    //** Draw triangles between adjacent struts
    this.DrawStrutConnection(node, strut1, strut2);
  }

  //** find triangle (intersection, p1 and p2)
  StrutConnection(node, strut1, strut2) {
    // Extend all four helpLines
    let extension = 0;
    let minus1 = this.ExtendHelpLine(strut1.minus, extension);
    let plus1 = this.ExtendHelpLine(strut1.plus, extension);

    let minus2 = this.ExtendHelpLine(strut2.minus, extension);
    let plus2 = this.ExtendHelpLine(strut2.plus, extension);

    let lines1 = [minus1, plus1];
    let lines2 = [minus2, plus2];

    // Find intersections between extended helpLines
    let result = null;

    // noprotect
    for (let l1 of lines1) {
      // noprotect
      for (let l2 of lines2) {
        let p = this.LineIntersection(l1, l2);
        if (!p) continue;

        p.distance = dist(node.pos.x, node.pos.y, p.x, p.y);
        p.line1 = l1;
        p.line2 = l2;

        if (result == null || p.distance > result.distance) {
          result = p;
        }
      }
    }

    if (!result) {
      //console.log("No helpLine intersection");
      return;
    }

    // Find opposite helpLines
    let opposite1 = result.line1 === minus1 ? plus1 : minus1;
    let opposite2 = result.line2 === minus2 ? plus2 : minus2;

    let p1 = this.PerpendicularPoint(result, opposite1);
    let p2 = this.PerpendicularPoint(result, opposite2);

    //console.log(p1)

    if (!p1 || !p2) return;

    //console.log("result " + intersection)
    let intersection = new p5.Vector(result.x, result.y);
    p1 = new p5.Vector(p1.x, p1.y);
    p2 = new p5.Vector(p2.x, p2.y);
    return { intersection, p1, p2 };
  }

  DrawStrutConnection(node, strut1, strut2) {
    // Extend all four helpLines
    let extension = 0;
    let minus1 = this.ExtendHelpLine(strut1.minus, extension);
    let plus1 = this.ExtendHelpLine(strut1.plus, extension);

    let minus2 = this.ExtendHelpLine(strut2.minus, extension);
    let plus2 = this.ExtendHelpLine(strut2.plus, extension);

    let lines1 = [minus1, plus1];
    let lines2 = [minus2, plus2];

    // Find intersections between extended helpLines
    let result = null;

    // noprotect
    for (let l1 of lines1) {
      // noprotect
      for (let l2 of lines2) {
        let p = this.LineIntersection(l1, l2);
        if (!p) continue;

        p.distance = dist(node.pos.x, node.pos.y, p.x, p.y);
        p.line1 = l1;
        p.line2 = l2;

        if (result == null || p.distance > result.distance) {
          result = p;
        }
      }
    }

    if (!result) {
      console.log("No helpLine intersection");
      return;
    }

    // Find opposite helpLines
    let opposite1 = result.line1 === minus1 ? plus1 : minus1;
    let opposite2 = result.line2 === minus2 ? plus2 : minus2;

    let p1 = this.PerpendicularPoint(result, opposite1);
    let p2 = this.PerpendicularPoint(result, opposite2);

    if (!p1 || !p2) return;

    push();

    // Draw extended helpLines
    stroke(0, 150, 0);
    strokeWeight(1);

    /*
    // noprotect
    for (let l of lines1) {
      line(l.x1, l.y1, l.x2, l.y2);
    }

    stroke(0, 0, 255);

    // noprotect
    for (let l of lines2) {
      line(l.x1, l.y1, l.x2, l.y2);
    }

    // Draw intersection
    noStroke();
    fill(0, 0, 0);
    circle(result.x, result.y, 3);

    // Draw projection points
    fill(0, 0, 0);
    circle(p1.x, p1.y, 3);
    circle(p2.x, p2.y, 3);
    */

    // Draw triangle
    //fill(190, 50, 60, 100);
    fill(255, 0, 0, 50);
    stroke(190, 50, 60);
    strokeWeight(1);

    triangle(result.x, result.y, p1.x, p1.y, p2.x, p2.y);

    pop();

    return { p1, p2 };
  }

  //** 4 **
  LineIntersection(l1, l2) {
    let dx1 = l1.x2 - l1.x1;
    let dy1 = l1.y2 - l1.y1;

    let dx2 = l2.x2 - l2.x1;
    let dy2 = l2.y2 - l2.y1;

    let dx3 = l2.x1 - l1.x1;
    let dy3 = l2.y1 - l1.y1;

    let D = dx1 * dy2 - dy1 * dx2;

    if (abs(D) < 0.00001) return null;

    let t = (dx3 * dy2 - dy3 * dx2) / D;
    let u = (dx3 * dy1 - dy3 * dx1) / D;

    // Check finite line segments
    if (t < 0 || t > 1 || u < 0 || u > 1) return null;

    return {
      x: l1.x1 + t * dx1,
      y: l1.y1 + t * dy1,
    };
  }

  //** 5 **
  DrawSingleStrut(strut) {
    push();
    stroke(strut.isTie ? color(30, 100, 180) : color(255, 0, 20));
    fill(strut.isTie ? color(0, 0, 0, 0) : color(255, 0, 0, 20));
    strokeWeight(1);

    beginShape();
    vertex(strut.minus.x1, strut.minus.y1);
    vertex(strut.minus.x2, strut.minus.y2);
    vertex(strut.plus.x2, strut.plus.y2);
    vertex(strut.plus.x1, strut.plus.y1);
    endShape(CLOSE);

    line(strut.minus.x1, strut.minus.y1, strut.minus.x2, strut.minus.y2);
    line(strut.plus.x2, strut.plus.y2, strut.plus.x1, strut.plus.y1);

    pop();
  }

  DrawTie(node, element) {
    let x1 = node.pos.x;
    let y1 = node.pos.y;

    let startIsNode =
      dist(x1, y1, element.startPos.x, element.startPos.y) <
      dist(x1, y1, element.endPos.x, element.endPos.y);

    let endPos = startIsNode ? element.endPos : element.startPos;

    push();

    stroke(30, 100, 180);
    strokeWeight(4);

    line(x1, y1, endPos.x, endPos.y);

    pop();
  }
}
