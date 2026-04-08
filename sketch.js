/* =============================================
   sketch.js — p5.js modo global + JS DOM
   ============================================= */


// ================================================
// VARIABLES GLOBALES
// ================================================

let particulas = [];

let colores = [
  [148, 25,   66],
  [148, 46,   25],
  [192, 128, 240],
  [240, 100, 100],
];
let colorActual = 0;

let canvasDemo;
let modoDemo = false;


// ================================================
// SETUP
// ================================================
function setup() {

  let contenedor = document.getElementById('canvas-container');
  let lienzo = createCanvas(contenedor.offsetWidth, contenedor.offsetHeight);
  lienzo.parent('canvas-container');

  for (let i = 0; i < 80; i++) {
    particulas.push(crearParticula());
  }

  canvasDemo = createGraphics(800, 350);
  document.getElementById('canvas-demo-container').appendChild(canvasDemo.elt);
  canvasDemo.background(15, 15, 19);
  mostrarInstrucciones();
}


// ================================================
// DRAW
// ================================================
function draw() {

  background(15, 15, 19, 25);

  for (let pt of particulas) {

    let dx = mouseX - pt.x;
    let dy = mouseY - pt.y;
    let distancia = sqrt(dx * dx + dy * dy);

    if (distancia < 200) {
      pt.vx -= dx * 0.002;
      pt.vy -= dy * 0.002;
    }

    pt.x += pt.vx;
    pt.y += pt.vy;

    pt.vx *= 0.98;
    pt.vy *= 0.98;

    if (abs(pt.vx) < 0.2) pt.vx += random(-0.3, 0.3);
    if (abs(pt.vy) < 0.2) pt.vy += random(-0.3, 0.3);

    if (pt.x < 0 || pt.x > width)  pt.vx *= -1;
    if (pt.y < 0 || pt.y > height) pt.vy *= -1;

    let [r, g, b] = colores[colorActual];

    // ============================================
    // CAMBIO: efecto parpadeo (twinkle)
    // Hace que las estrellas brillen dinámicamente
    // ============================================
    pt.alpha += sin(frameCount * 0.05 * pt.parpadeo) * 2;

    // ============================================
    // CAMBIO: estilo visual de estrella (brillo)
    // ============================================
    fill(r, g, b, pt.alpha);
    stroke(r, g, b, pt.alpha + 40);
    strokeWeight(0.5);

    // ============================================
    // CAMBIO: dibujar estrella en vez de círculo
    // ============================================
    dibujarEstrella(pt.x, pt.y, pt.tamano * 0.5, pt.tamano, 5);
  }

  if (mouseIsPressed && modoDemo) {
    let [r, g, b] = colores[colorActual];
    canvasDemo.stroke(r, g, b, 200);
    canvasDemo.strokeWeight(4);
    canvasDemo.line(mouseX, mouseY, pmouseX, pmouseY);
  }
}


// ================================================
// EVENTOS
// ================================================

function mouseMoved() {
  let rect = canvasDemo.elt.getBoundingClientRect();
  modoDemo = (
    mouseX >= rect.left && mouseX <= rect.right &&
    mouseY >= rect.top  && mouseY <= rect.bottom
  );
}

function windowResized() {
  let contenedor = document.getElementById('canvas-container');
  resizeCanvas(contenedor.offsetWidth, contenedor.offsetHeight);
}


// ================================================
// FUNCIONES PROPIAS
// ================================================

function crearParticula() {
  return {
    x:      random(width),
    y:      random(height),
    vx:     random(-1, 1),
    vy:     random(-1, 1),
    tamano: random(2, 6),
    alpha:  random(80, 180),

    // ============================================
    // CAMBIO: velocidad de parpadeo individual
    // cada estrella brilla distinto
    // ============================================
    parpadeo: random(0.5, 2),
  };
}


// ================================================
// CAMBIO: función para dibujar estrellas ⭐
// ================================================
function dibujarEstrella(x, y, radioInterno, radioExterno, puntas) {
  let angulo = TWO_PI / puntas;
  let mitad = angulo / 2;

  beginShape();
  for (let a = 0; a < TWO_PI; a += angulo) {
    let sx = x + cos(a) * radioExterno;
    let sy = y + sin(a) * radioExterno;
    vertex(sx, sy);

    sx = x + cos(a + mitad) * radioInterno;
    sy = y + sin(a + mitad) * radioInterno;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}


function mostrarInstrucciones() {
  canvasDemo.fill(80, 80, 100);
  canvasDemo.noStroke();
  canvasDemo.textAlign(CENTER, CENTER);
  canvasDemo.textSize(14);
  canvasDemo.text('Haz clic y arrastra para dibujar ✏️', 400, 175);
}


// ================================================
// DOM
// ================================================

document.addEventListener('DOMContentLoaded', function () {

  document.getElementById('year').textContent = new Date().getFullYear();

  document.getElementById('btn-color').addEventListener('click', function () {
    colorActual = (colorActual + 1) % colores.length;

    let coloresCSS = ['rgb(148 25 66)', 'rgb(148 46 25)', 'rgb(25 148 107)', 'rgb(148 107 25)'];
    this.style.background = coloresCSS[colorActual];
    this.style.color = '#000';

    // CAMBIO: ahora cambia todo el fondo
    document.body.style.backgroundColor = coloresCSS[colorActual];
  });

  document.getElementById('btn-limpiar').addEventListener('click', function () {
    canvasDemo.background(15, 15, 19);
    mostrarInstrucciones();
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.tarjeta').forEach(function (tarjeta) {
    tarjeta.style.opacity = '0';
    tarjeta.style.transform = 'translateY(30px)';
    tarjeta.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(tarjeta);
  });

});