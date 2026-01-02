// A. ESTRUCTURA DE DATOS (GENERACIÓN AUTOMÁTICA)
// Generamos las parejas del 1 al 58 (29 parejas en total)
const PAREJAS_JUEGO = [];
for (let i = 1; i <= 57; i += 2) {
  PAREJAS_JUEGO.push({
    rey: `${i}.jpg`,      // Fotos impares: Reyes
    falleret: `${i + 1}.jpg` // Fotos pares: Fallerets
  });
}

// B. VARIABLES DE ESTADO
let puntuacion = 0;
let parejasPendientes = [...PAREJAS_JUEGO];
let rondaActual;
let falleretSeleccionado = null;

// C. REFERENCIAS DEL DOM
const fotoReyEl = document.getElementById('foto-rey');
const cuadriculaOpcionesEl = document.getElementById('cuadricula-opciones');
const puntuacionEl = document.getElementById('puntuacion');
const btnComprobarEl = document.getElementById('btn-comprobar');

// D. FUNCIONES PRINCIPALES
function iniciarRonda() {
  if (parejasPendientes.length === 0) {
    mostrarResultadoFinal();
    return;
  }
  
  // Reiniciar estado de la ronda
  falleretSeleccionado = null;
  cuadriculaOpcionesEl.innerHTML = '';
  btnComprobarEl.disabled = true;

  // Elegir una pareja aleatoria de las pendientes
  const indiceAleatorio = Math.floor(Math.random() * parejasPendientes.length);
  rondaActual = parejasPendientes[indiceAleatorio];

  // Configurar opciones (Fallerets)
  const falleretCorrecto = rondaActual.falleret;
  // Obtener todos los fallerets posibles para usarlos como distractores
  const todosLosFallerets = PAREJAS_JUEGO.map(p => p.falleret);
  const distractores = todosLosFallerets.filter(f => f !== falleretCorrecto);
  
  // Mezclar distractores y elegir 3
  shuffleArray(distractores);
  const opciones = [falleretCorrecto, ...distractores.slice(0, 3)]; 

  // Mezclar las 4 opciones finales
  shuffleArray(opciones);

  // Mostrar el Rey Mago a la izquierda
  fotoReyEl.src = `images/${rondaActual.rey}`;

  // Crear elementos visuales para los Fallerets
  opciones.forEach(fileName => {
    const img = document.createElement('img');
    img.src = `images/${fileName}`;
    img.alt = 'Opción Falleret';
    img.className = 'opcion-foto';
    img.dataset.falleretId = fileName;
    img.addEventListener('click', manejarSeleccion);
    cuadriculaOpcionesEl.appendChild(img);
  });
}

function manejarSeleccion(event) {
  // Quitar selección visual previa
  document.querySelectorAll('.opcion-foto').forEach(img => {
    img.classList.remove('seleccionada');
  });
  // Marcar la nueva selección
  event.target.classList.add('seleccionada');
  falleretSeleccionado = event.target.dataset.falleretId;
  btnComprobarEl.disabled = false;
}

function comprobarRespuesta() {
  if (!falleretSeleccionado) return;
  
  const esCorrecto = falleretSeleccionado === rondaActual.falleret;
  const mensajeEl = document.createElement('div');
  mensajeEl.style.textAlign = 'center';
  mensajeEl.style.width = '100%';
  mensajeEl.style.fontSize = '1.2em';
  mensajeEl.style.fontWeight = 'bold';

  if (esCorrecto) {
    puntuacion++;
    puntuacionEl.textContent = puntuacion;
    mensajeEl.textContent = '¡Correcto! 🌟';
    mensajeEl.style.color = 'green';
  } else {
    // Si falla, indicamos quién era el falleret correcto
    mensajeEl.textContent = `Incorrecto ❌. El falleret era el número ${rondaActual.falleret.replace('.jpg', '')}.`;
    mensajeEl.style.color = 'red';
  }

  // Eliminar la pareja jugada para que no se repita
  parejasPendientes = parejasPendientes.filter(p => p.falleret !== rondaActual.falleret);

  // Limpiar opciones y mostrar mensaje
  cuadriculaOpcionesEl.innerHTML = '';
  cuadriculaOpcionesEl.appendChild(mensajeEl);

  // Preparar botón para la siguiente ronda
  btnComprobarEl.disabled = true;
  btnComprobarEl.textContent = 'Siguiente Pareja...';
  
  setTimeout(() => {
    btnComprobarEl.textContent = 'Comprobar Pareja';
    iniciarRonda();
  }, 2000);
}

function mostrarResultadoFinal() {
  cuadriculaOpcionesEl.innerHTML = `
    <div style="text-align: center; padding: 50px; width: 100%;">
      <h2>¡Juego Terminado! 🎁</h2>
      <p>Has conseguido un total de <strong>${puntuacion} aciertos</strong>.</p>
      <button onclick="window.location.reload()" style="padding: 10px 20px; cursor: pointer;">Volver a Jugar</button>
    </div>
  `;
  fotoReyEl.style.visibility = 'hidden';
  btnComprobarEl.style.display = 'none';
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Eventos e inicio
btnComprobarEl.addEventListener('click', comprobarRespuesta);
document.addEventListener('DOMContentLoaded', iniciarRonda);