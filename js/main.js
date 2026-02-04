// --- CONFIGURACIÓN DE CANVASES ---

const canvasOOP = document.getElementById("canvasOOP");
const canvasRandom = document.getElementById("canvasRandom");
const canvasMultiple = document.getElementById("canvasMultiple");

const ctx = canvasOOP.getContext("2d");
const ctxRandom = canvasRandom.getContext("2d");
const ctxMultiple = canvasMultiple.getContext("2d");

// Establecer dimensiones
const W = 300;
const H = 200;

canvasOOP.width = canvasRandom.width = canvasMultiple.width = W;
canvasOOP.height = canvasRandom.height = canvasMultiple.height = H;

// Colores de fondo
canvasOOP.style.background = "#ff8";
canvasRandom.style.background = "#e6f7f6";
canvasMultiple.style.background = "#fcfb97";

// --- CLASE CIRCLE ---

class Circle {
  constructor(x, y, radius, color, text, backcolor, ancho_linea) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.backcolor = backcolor;
    this.ancho_linea = ancho_linea || 1; // Valor por defecto si no se envía
  }

  draw(context) {
    context.beginPath();
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.fillStyle = this.backcolor;
    context.fill();
    context.lineWidth = this.ancho_linea;
    context.strokeStyle = this.color;
    context.stroke();

    // Estilo del texto
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 20px cursive";
    context.fillStyle = "white";
    context.fillText(this.text, this.posX, this.posY);
    context.closePath();
  }
}

// --- 1. CÍRCULO ESTÁTICO (CENTRADOO) ---

let miCirculo = new Circle(
  canvasOOP.width / 2,
  canvasOOP.height / 2,
  50,
  "rgb(100, 136, 255)",
  "DENISE",
  "rgb(207, 144, 236)",
  3
);
miCirculo.draw(ctx);

// --- 2. CÍRCULO ALEATORIO ÚNICO ---

// Primero definimos el radio para calcular los límites
let randomRadius = Math.floor(Math.random() * 50 + 30); 

// El límite es: (Random * (Ancho - Diámetro)) + Radio
let randomX = Math.random() * (canvasRandom.width - (randomRadius * 2)) + randomRadius;
let randomY = Math.random() * (canvasRandom.height - (randomRadius * 2)) + randomRadius;

let miCirculoRandom = new Circle(
  randomX,
  randomY,
  randomRadius,
  "green",
  "Tec",
  "rgb(83, 186, 52)",
  5
);
miCirculoRandom.draw(ctxRandom);

// --- 3. MÚLTIPLES CÍRCULOS ALEATORIOS ---

let arrayCircle = [];

for (let i = 0; i < 5; i++) {
  let radiusM = Math.floor(Math.random() * 10 + 20);

  // Cálculo para evitar que se salgan
  let xM = Math.random() * (canvasMultiple.width - (radiusM * 2)) + radiusM;
  let yM = Math.random() * (canvasMultiple.height - (radiusM * 2)) + radiusM;

  let miCirculoMultiple = new Circle(
    xM,
    yM,
    radiusM,
    "#9e500d",
    i + 1,
    "#f29a4e",
    2
  );

  arrayCircle.push(miCirculoMultiple);
  arrayCircle[i].draw(ctxMultiple);
}