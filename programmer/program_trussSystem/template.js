class Template {

  constructor(id, name) {

    this.id = id;
    this.name = name;

    this.selected = false;
  }

  // Draw small preview
  DrawPreview(x, y, w, h) {

    push();

    // Poster background
    fill(255,255,255,150);
    strokeWeight(1);
    stroke(0);
    rect(x, y, w, h);

    // Template name
    noStroke();
    fill(0);
    textAlign(CENTER, TOP);
    text(this.name, x + w/2, y + 10);

    // Draw figure
    //this.DrawFigure_1(x, y);
    //this.DrawFigure_2(x, y);
    //this.DrawFigure_3(x, y);

    // Selection frame
    if (this.selected) {
      noFill();
      stroke(0, 255, 0,100);
      strokeWeight(10);
      rect(x, y, w, h);
    }

    pop();
  }

  // Select template
  Select() {
    this.selected = true;
  }

  /*
  // Create actual truss
  Create() {
    if (this.id>=0) {
      console.log("test " + this.id)
    }
  }
  */


}