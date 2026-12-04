// ===== Diario de estudio =====
// Las sesiones se guardan en localStorage para que no se pierdan al recargar.

const CLAVE = "diarioDeEstudio.sesiones";

// Elementos de la página que vamos a usar.
const formulario = document.getElementById("formulario");
const fechaInput = document.getElementById("fecha");
const temaInput = document.getElementById("tema");
const minutosInput = document.getElementById("minutos");
const errorTexto = document.getElementById("error");
const lista = document.getElementById("lista");
const vacio = document.getElementById("vacio");
const rachaNumero = document.getElementById("racha-numero");
const rachaTexto = document.getElementById("racha-texto");
const rachaMejor = document.getElementById("racha-mejor");

// ===== Utilidades de fecha =====

// Devuelve la fecha como "AAAA-MM-DD" usando la fecha LOCAL del usuario.
// No usamos toISOString() porque esa función trabaja en UTC.
function fechaISO(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

// Convierte "AAAA-MM-DD" en un Date local.
// Importante: new Date("2026-12-03") se interpreta en UTC, por eso separamos.
function desdeISO(texto) {
  const [anio, mes, dia] = texto.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

// Devuelve el día siguiente a una fecha "AAAA-MM-DD", siempre en hora local.
function diaSiguiente(textoISO) {
  const fecha = desdeISO(textoISO);
  fecha.setDate(fecha.getDate() + 1);
  return fechaISO(fecha);
}

// Formatea una fecha como "Jueves, 3 de diciembre de 2026".
const formatoFecha = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function formatearFecha(textoISO) {
  const texto = formatoFecha.format(desdeISO(textoISO));
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// ===== Guardar y cargar sesiones =====

function cargarSesiones() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(datos) ? datos : [];
  } catch (error) {
    // Si los datos están dañados, empezamos con una lista vacía.
    return [];
  }
}

function guardarSesiones(sesiones) {
  localStorage.setItem(CLAVE, JSON.stringify(sesiones));
}

// ===== Cálculo de la racha =====

// Un día cuenta si tiene al menos una sesión.
// La racha son los días consecutivos que terminan hoy.
// Si hoy no hay sesión pero ayer sí, la racha sigue viva.
function calcularRacha(sesiones) {
  const dias = new Set(sesiones.map((sesion) => sesion.fecha));

  const hoy = new Date();
  const cursor = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

  // Si hoy no hay sesión, comprobamos si la racha sigue viva con ayer.
  if (!dias.has(fechaISO(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dias.has(fechaISO(cursor))) {
      return 0;
    }
  }

  // Contamos hacia atrás mientras haya sesiones.
  let racha = 0;
  while (dias.has(fechaISO(cursor))) {
    racha++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return racha;
}

// La mejor racha es la secuencia más larga de días consecutivos con sesión.
// No depende de hoy: es el máximo histórico.
function calcularMejorRacha(sesiones) {
  // Días únicos ordenados del más antiguo al más reciente.
  const dias = [...new Set(sesiones.map((sesion) => sesion.fecha))].sort();

  let mejorRacha = 0;
  let rachaActual = 0;
  let diaAnterior = null;

  dias.forEach((dia) => {
    // Si este día sigue al anterior, la racha continúa; si no, empieza de nuevo.
    if (diaAnterior !== null && dia === diaSiguiente(diaAnterior)) {
      rachaActual++;
    } else {
      rachaActual = 1;
    }

    mejorRacha = Math.max(mejorRacha, rachaActual);
    diaAnterior = dia;
  });

  return mejorRacha;
}

// ===== Dibujar la página =====

function mostrarRacha(sesiones) {
  const racha = calcularRacha(sesiones);
  rachaNumero.textContent = racha;
  rachaTexto.textContent = racha === 1 ? "día seguido" : "días seguidos";

  const mejorRacha = calcularMejorRacha(sesiones);
  rachaMejor.textContent = `Mejor racha: ${mejorRacha} ${mejorRacha === 1 ? "día" : "días"}`;
}

function mostrarSesiones(sesiones) {
  lista.innerHTML = "";

  // Ordenamos de la más reciente a la más antigua.
  const ordenadas = [...sesiones].sort((a, b) => b.fecha.localeCompare(a.fecha));

  ordenadas.forEach((sesion) => {
    const elemento = document.createElement("li");
    elemento.className = "sesion";

    const info = document.createElement("div");

    const tema = document.createElement("p");
    tema.className = "sesion__tema";
    tema.textContent = sesion.tema;

    const fecha = document.createElement("p");
    fecha.className = "sesion__fecha";
    fecha.textContent = formatearFecha(sesion.fecha);

    const minutos = document.createElement("span");
    minutos.className = "sesion__minutos";
    minutos.textContent = `${Number(sesion.minutos).toLocaleString("es-ES")} min`;

    info.append(tema, fecha);
    elemento.append(info, minutos);
    lista.appendChild(elemento);
  });

  // Mostramos el texto de lista vacía solo cuando no hay sesiones.
  vacio.hidden = sesiones.length > 0;
}

function renderizar() {
  const sesiones = cargarSesiones();
  mostrarRacha(sesiones);
  mostrarSesiones(sesiones);
}

// ===== Formulario =====

function mostrarError(mensaje) {
  errorTexto.textContent = mensaje;
  errorTexto.hidden = false;
}

function ocultarError() {
  errorTexto.hidden = true;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  ocultarError();

  const fecha = fechaInput.value;
  const tema = temaInput.value.trim();
  const minutos = Number(minutosInput.value);

  // Validaciones con mensajes en español.
  if (!fecha) {
    mostrarError("Elige una fecha.");
    return;
  }

  if (!tema) {
    mostrarError("Escribe el tema que has estudiado.");
    return;
  }

  if (!minutosInput.value || !Number.isFinite(minutos) || minutos <= 0) {
    mostrarError("Los minutos deben ser un número mayor que 0.");
    return;
  }

  const sesiones = cargarSesiones();

  // Añadimos la sesión al principio de la lista.
  sesiones.unshift({ fecha, tema, minutos });

  guardarSesiones(sesiones);
  renderizar();

  // Limpiamos el formulario y dejamos la fecha en hoy.
  formulario.reset();
  fechaInput.value = fechaISO(new Date());
  temaInput.focus();
});

// Escondemos el error en cuanto el usuario corrige algo.
formulario.addEventListener("input", ocultarError);

// ===== Inicio =====

// Por defecto, el campo de fecha muestra el día de hoy.
fechaInput.value = fechaISO(new Date());
renderizar();
