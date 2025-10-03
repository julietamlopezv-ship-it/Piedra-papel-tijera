let scoreJugador = 0;
let scoreComputadora = 0;

const botones = document.querySelectorAll(".choice");
const resultado = document.getElementById("resultado");
const marcadorJugador = document.getElementById("score-jugador");
const marcadorComputadora = document.getElementById("score-computadora");
const reiniciarBtn = document.getElementById("reiniciar");

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const eleccionJugador = boton.dataset.choice;
    const eleccionComputadora = generarComputadora();
    const ganador = determinarGanador(eleccionJugador, eleccionComputadora);
    mostrarResultado(eleccionJugador, eleccionComputadora, ganador);
    actualizarMarcador(ganador);
  });
});

function generarComputadora() {
  const opciones = ["Piedra", "Papel", "Tijera"];
  const random = Math.floor(Math.random() * 3);
  return opciones[random];
}

function determinarGanador(jugador, computadora) {
  if (jugador === computadora) return "empate";
  if (
    (jugador === "Piedra" && computadora === "Tijera") ||
    (jugador === "Papel" && computadora === "Piedra") ||
    (jugador === "Tijera" && computadora === "Papel")
  ) {
    return "jugador";
  }
  return "computadora";
}

function mostrarResultado(jugador, computadora, ganador) {
  if (ganador === "empate") {
    // Mensaje de empate más claro, evitando "X le gana a X"
    resultado.textContent = `¡Empate! Ambos eligieron ${jugador}`;
  } else if (ganador === "jugador") {
    resultado.textContent = `¡Ganaste! ${jugador} le gana a ${computadora}`;
  } else {
    resultado.textContent = `¡Perdiste! ${computadora} le gana a ${jugador}`;
  }
}

function actualizarMarcador(ganador) {
  if (ganador === "jugador") {
    scoreJugador++;
    marcadorJugador.textContent = scoreJugador;
  } else if (ganador === "computadora") {
    scoreComputadora++;
    marcadorComputadora.textContent = scoreComputadora;
  }
}

reiniciarBtn.addEventListener("click", () => {
  scoreJugador = 0;
  scoreComputadora = 0;
  marcadorJugador.textContent = scoreJugador;
  marcadorComputadora.textContent = scoreComputadora;
  resultado.textContent = "¡Elegí a continuación!";
});