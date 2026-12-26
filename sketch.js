
// ===== JABBERWOCKY INTERACTIVE POEM =====
// Responsive canvas and interface

// === GLOBAL VARIABLES ===

let images = [];
let poemLines = [];
let step = 0;
let resetPoints = [4, 7, 9, 13, 18, 20];

let nameInput;
let userName = "";
let poemCanvas;

// === LOAD IMAGES ===

function preload() {
  for (let i = 0; i <= 23; i++) {
    images[i] = loadImage(
      `jab${i === 0 ? "" : i}.png`
    );
  }
}

// === SETUP ===

function setup() {

  document.body.style.margin = "0";
  document.body.style.overflow = "hidden";
  document.body.style.backgroundColor = "#000000";

  let canvasSize = min(windowWidth, windowHeight);

  poemCanvas = createCanvas(canvasSize, canvasSize);

  textAlign(CENTER, CENTER);
  fill(255);

  // === NAME INPUT ===

  nameInput = createInput();
  nameInput.attribute("placeholder", "Enter your name");
  nameInput.style("text-align", "center");
  nameInput.style("box-sizing", "border-box");
  nameInput.style("z-index", "10");

  nameInput.mousePressed(() => {
    if (nameInput.attribute("placeholder") === "Enter your name") {
      nameInput.attribute("placeholder", "");
    }
  });

  nameInput.input(() => {
    userName = nameInput.value().trim();
  });

  // === POEM LINES ===

  poemLines = [
    "’Twas brillig, and the slithy toves\ndid gyre and gimble in the wabe:",
    "All mimsy were the borogoves,",
    "And the mome raths outgrabe.",
    "“Beware the Jabberwock, HERE!",
    "The jaws that bite, the claws that catch!",
    "Beware the Jubjub bird, and shun\nthe frumious Bandersnatch!”",
    "They took their vorpal sword in hand;\nlong time the manxome foe they sought",
    "So rested HERE by the Tumtum tree\nand stood awhile in thought.",
    "And, as in uffish thought they stood,",
    "The Jabberwock, with eyes of flame,",
    "Came whiffling through the tulgey wood,",
    "And burbled as it came!",
    "One, two!",
    "One, two!",
    "And through and through,",
    "The vorpal blade went snicker-snack!",
    "They left it dead, and with its head,\nthey went galumphing back.",
    "And hast thou slain \nThe Jabberwock, HERE?",
    "O frabjous day! Callooh! Callay!”\nhe chortled in his joy.",
    "’Twas brillig, and the slithy toves\ndid gyre and gimble in the wabe:",
    "All mimsy were the borogoves,",
    "And the mome raths outgrabe.",
  ];

  updateResponsiveLayout();
}

// === RESPONSIVE LAYOUT ===

function updateResponsiveLayout() {

  const canvasSize = min(windowWidth, windowHeight);

  resizeCanvas(canvasSize, canvasSize, true);

  const offsetX = (windowWidth - width) / 2;
  const offsetY = (windowHeight - height) / 2;

  poemCanvas.style("position", "fixed");
  poemCanvas.style("left", offsetX + "px");
  poemCanvas.style("top", offsetY + "px");

  const scaleFactor = width / 650;

  const inputWidth = 200 * scaleFactor;
  const inputHeight = 30 * scaleFactor;

  nameInput.size(inputWidth, inputHeight);

  nameInput.style("position", "fixed");

  nameInput.style(
    "left",
    offsetX + width / 2 - inputWidth / 2 + "px"
  );

  nameInput.style(
    "top",
    offsetY + height * 0.65 + "px"
  );

  nameInput.style(
    "font-size",
    16 * scaleFactor + "px"
  );
}

// === DRAW ===

function draw() {

  const scaleFactor = width / 650;

  textAlign(CENTER, CENTER);
  textSize(24 * scaleFactor);

  background("#67b3da");

  // === TITLE CARD ===

  if (step === 0) {

    image(images[0], 0, 0, width, height);

    fill(255);

    text(
      "Click the right arrow →",
      width / 2,
      height * 0.8
    );

    nameInput.show();

    return;
  }

  nameInput.hide();

  // === FIND STANZA START ===

  let startIndex = 1;

  for (let i = 0; i < resetPoints.length; i++) {

    if (step >= resetPoints[i]) {
      startIndex = resetPoints[i];
    }
  }

  // === DRAW LAYERED IMAGES ===

  for (
    let i = startIndex;
    i <= step && i < images.length;
    i++
  ) {
    image(images[i], 0, 0, width, height);
  }

  // === PERSONALIZED POEM TEXT ===

  if (step - 1 < poemLines.length) {

    let currentPoemLine = poemLines[step - 1];

    currentPoemLine = currentPoemLine.replaceAll(
      "HERE",
      userName || "my child"
    );

    // Ensure longer text fits inside the canvas.

    let responsiveTextSize = 24 * scaleFactor;

    textSize(responsiveTextSize);

    const individualLines = currentPoemLine.split("\n");

    let widestText = 0;

    for (const poemSegment of individualLines) {
      widestText = max(
        widestText,
        textWidth(poemSegment)
      );
    }

    const availableTextWidth = width * 0.58;

    if (widestText > availableTextWidth) {

      responsiveTextSize *=
        availableTextWidth / widestText;

      textSize(responsiveTextSize);
    }

    fill(0);

    text(
      currentPoemLine,
      width * 0.7,
      height * 0.1
    );
  }
}

// === KEY CONTROLS ===

function keyPressed() {

  if (keyCode === RIGHT_ARROW) {

    if (step === 0) {

      userName = nameInput.value().trim();

      nameInput.hide();
    }

    step = min(step + 1, images.length - 1);

    return false;

  } else if (keyCode === LEFT_ARROW) {

    step = max(0, step - 1);

    return false;
  }
}

// === WINDOW RESIZE ===

function windowResized() {

  updateResponsiveLayout();
}
