const palabras = [
    "informatica",
    "electricidad",
    "mecanica",
    "electronica",
    "dibujotecnico",
    "kinal",
    "opusdei",
    "taller",
    "beca",
    "estudiante",
    "profesor",
    "laboratorio",
    "computadora",
    "proyecto",
    "curso",
    "tecnologia",
    "capacitacion",
    "certificacion",
    "formacion",
    "educacion"
];

let palabraSecreta = "";
let intentos = 0;
const maxIntentos = 7;
let letrasUsadas = [];
let palabraAdivinada = [];

const palabraContainer = document.getElementById("palabra-container");
const botonesContainer = document.getElementById("botones-container");
const mensaje = document.getElementById("mensaje");
const canvas = document.getElementById("ahorcado-canvas");
const ctx = canvas.getContext("2d");
const reiniciarBtn = document.getElementById("reiniciar-btn");

// Se inicia el juego
function iniciarJuego() {
    palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)];
    palabraAdivinada = Array(palabraSecreta.length).fill("_");
    intentos = 0;
    letrasUsadas = [];
    mensaje.textContent = "";
    palabraContainer.textContent = palabraAdivinada.join(" ");
    botonesContainer.innerHTML = "";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dibujarBase();
    crearBotones();
}

// Se crean los botones para cada letra
function crearBotones() {
    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    for (let letra of letras) {
        const btn = document.createElement("button");
        btn.textContent = letra;
        btn.addEventListener("click", () => adivinarLetra(letra.toLowerCase(), btn));
        botonesContainer.appendChild(btn);
    }
}

// ver si la palabra esta adivinada
function adivinarLetra(letra, btn) {
    if (letrasUsadas.includes(letra)) return;
    letrasUsadas.push(letra);

    if (palabraSecreta.includes(letra)) {
        for (let i = 0; i < palabraSecreta.length; i++) {
            if (palabraSecreta[i] === letra) palabraAdivinada[i] = letra;
        }
        if (btn) btn.classList.add("correcta");
        mostrarPalabra();

        if (!palabraAdivinada.includes("_")) {
            mensaje.textContent = `¡Felicidades! Adivinaste la palabra en ${intentos} intentos.`;
            bloquearBotones();
        }
    } else {
        intentos++;
        if (btn) btn.classList.add("incorrecta");
        dibujarAhorcado(intentos);

        if (intentos >= maxIntentos) {
            mensaje.textContent = `Perdiste. La palabra era: ${palabraSecreta}`;
            bloquearBotones();
        }
    }
}

function mostrarPalabra() {
    palabraContainer.textContent = palabraAdivinada.join(" ");
}

function bloquearBotones() {
    const botones = document.querySelectorAll("#botones-container button");
    botones.forEach(btn => btn.disabled = true);
}

// Dibujar la base del ahorcado
function dibujarBase() {
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#000";
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.lineTo(50, 50);
    ctx.lineTo(150, 50);
    ctx.lineTo(150, 80);
    ctx.stroke();
}

// Dibujar las partes del ahorcado dependiendo de los initentos
function dibujarAhorcado(intento) {
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#000";
    switch(intento) {
        case 1: // Cabeza
            ctx.beginPath();
            ctx.arc(150, 110, 30, 0, Math.PI * 2);
            ctx.stroke();
            break;
        case 2: // Torso
            ctx.beginPath();
            ctx.moveTo(150, 140);
            ctx.lineTo(150, 220);
            ctx.stroke();
            break;
        case 3: // Pierna iz
            ctx.beginPath();
            ctx.moveTo(150, 220);
            ctx.lineTo(120, 270);
            ctx.stroke();
            break;
        case 4: // Pierna der
            ctx.beginPath();
            ctx.moveTo(150, 220);
            ctx.lineTo(180, 270);
            ctx.stroke();
            break;
        case 5: // Brazo iz
            ctx.beginPath();
            ctx.moveTo(150, 160);
            ctx.lineTo(120, 200);
            ctx.stroke();
            break;
        case 6: // Brazo der
            ctx.beginPath();
            ctx.moveTo(150, 160);
            ctx.lineTo(180, 200);
            ctx.stroke();
            break;
        case 7: // Ojos
            ctx.beginPath();
            ctx.moveTo(135, 95);
            ctx.lineTo(145, 105);
            ctx.moveTo(145, 95);
            ctx.lineTo(135, 105);
            ctx.moveTo(155, 95);
            ctx.lineTo(165, 105);
            ctx.moveTo(165, 95);
            ctx.lineTo(155, 105);
            ctx.stroke();
            break;
    }
}

// Detectar teclas
window.addEventListener("keydown", (e) => {
    const letra = e.key.toLowerCase();
    if (/^[a-zñ]$/i.test(letra)) {
        const btn = Array.from(botonesContainer.children)
            .find(b => b.textContent.toLowerCase() === letra);
        adivinarLetra(letra, btn);
    }
});

reiniciarBtn.addEventListener("click", iniciarJuego);
window.onload = iniciarJuego;
