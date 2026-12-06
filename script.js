const TELEFONO_WHATSAPP = "51933784849";

/* Los mensajes llegan al WhatsApp del autor de la demo (Mathias Lazo, desarrollo web).
   Cada demo usa su propio nombre en el mensaje para saber desde cuál escriben. */
const NOMBRE_DEMO = "«Sonrisa Clara» (landing para una clínica dental)";
const MENSAJE_GENERAL = `Hola Mathias, vi tu demo ${NOMBRE_DEMO} y me gustaría saber más sobre tus servicios de desarrollo web.`;

const SERVICIOS = [
  {
    titulo: "Limpieza Dental",
    descripcion: "Eliminación profunda de sarro y placa bacteriana con ultrasonido.",
    precio: "S/ 120",
    prefijo: "",
    sufijo: "",
    duracion: "45 minutos"
  },
  {
    titulo: "Ortodoncia",
    descripcion: "Brackets estéticos y alineadores invisibles personalizados.",
    precio: "S/ 180",
    prefijo: "Desde",
    sufijo: "al mes",
    duracion: "Evaluación inicial de 40 min"
  },
  {
    titulo: "Blanqueamiento",
    descripcion: "Aclara varios tonos tu sonrisa de forma segura y sin sensibilidad.",
    precio: "S/ 280",
    prefijo: "",
    sufijo: "",
    duracion: "1 hora"
  },
  {
    titulo: "Implantes",
    descripcion: "Recupera piezas dentales con titanio biocompatible de alta precisión.",
    precio: "S/ 1,400",
    prefijo: "Desde",
    sufijo: "",
    duracion: "Según diagnóstico"
  }
];

/* Horario publicado: lunes a sábado de 9:00 a 19:00 (hora de Lima) */
const HORARIO = { apertura: 9, cierre: 19, diasAbiertos: [1, 2, 3, 4, 5, 6] };

const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

const contenedorServicios = document.getElementById("contenedor-servicios");
const selectServicio = document.getElementById("select-servicio");
const btnMenu = document.getElementById("btn-menu");
const navPrincipal = document.getElementById("nav-principal");
const formCita = document.getElementById("form-cita");
const inputNombre = document.getElementById("input-nombre");
const errorNombre = document.getElementById("error-nombre");
const errorServicio = document.getElementById("error-servicio");
const btnCitaHero = document.getElementById("btnCita");
const btnAgenda = document.getElementById("btn-agenda");
const estadoClinica = document.getElementById("estado-clinica");
const toastEl = document.getElementById("toast");
const contenedorMapa = document.getElementById("contenedor-mapa");
const btnCargarMapa = document.getElementById("btn-cargar-mapa");

let timeoutToast = null;

/* ---------- Utilidades ---------- */

function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function crearIcono(id, tamano) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(tamano));
  svg.setAttribute("height", String(tamano));
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const uso = document.createElementNS(ns, "use");
  uso.setAttribute("href", `#${id}`);
  svg.appendChild(uso);
  return svg;
}

function desplazarA(elemento) {
  elemento?.scrollIntoView({ behavior: prefiereMenosMovimiento.matches ? "auto" : "smooth" });
}

function mostrarToast(mensaje) {
  if (!toastEl) return;
  toastEl.textContent = mensaje;
  toastEl.classList.remove("oculto");

  clearTimeout(timeoutToast);
  timeoutToast = setTimeout(() => {
    toastEl.classList.add("oculto");
  }, 4000);
}

function abrirWhatsApp(mensaje) {
  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  const ventana = window.open(url, "_blank");

  if (!ventana) {
    mostrarToast("No se pudo abrir WhatsApp. Permite las ventanas emergentes en tu navegador e inténtalo de nuevo.");
    return;
  }

  ventana.opener = null;
  mostrarToast("Abriendo WhatsApp…");
}

/* ---------- Servicios en bento ---------- */

function renderizarServicios() {
  const tarjetas = document.createDocumentFragment();
  const opciones = document.createDocumentFragment();

  SERVICIOS.forEach((servicio, indice) => {
    const item = crear("article", `bento-item bento-${indice + 1} revelar`);

    const cabecera = crear("div", "bento-cabecera");
    cabecera.append(crear("h3", "", servicio.titulo), crear("p", "bento-duracion", servicio.duracion));

    const precio = crear("p", "bento-precio");
    if (servicio.prefijo) precio.appendChild(crear("span", "precio-prefijo", servicio.prefijo));
    precio.appendChild(crear("span", "precio-monto", servicio.precio));
    if (servicio.sufijo) precio.appendChild(crear("span", "precio-sufijo", servicio.sufijo));

    const accion = crear("button", "bento-accion");
    accion.type = "button";
    accion.dataset.indice = String(indice);
    accion.append(crear("span", "", "Reservar"), crear("span", "sr-only", ` ${servicio.titulo}`), crearIcono("icono-flecha", 20));

    const pie = crear("div", "bento-pie");
    pie.append(precio, accion);

    item.append(cabecera, crear("p", "bento-descripcion", servicio.descripcion), pie);
    tarjetas.appendChild(item);

    const opcion = crear("option", "", servicio.titulo);
    opcion.value = servicio.titulo;
    opciones.appendChild(opcion);
  });

  contenedorServicios?.replaceChildren(tarjetas);
  selectServicio?.appendChild(opciones);
}

renderizarServicios();

contenedorServicios?.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-indice]");
  if (!boton) return;
  const servicio = SERVICIOS[Number(boton.dataset.indice)];
  if (!servicio || !selectServicio) return;

  selectServicio.value = servicio.titulo;
  limpiarError(selectServicio, errorServicio);
  desplazarA(document.getElementById("contacto"));
  inputNombre?.focus({ preventScroll: true });
  mostrarToast(`${servicio.titulo} seleccionado. Escribe tu nombre para reservar.`);
});

/* ---------- Estado de la clínica según el horario publicado ---------- */

function horaEnLima() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Lima",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23"
  }).formatToParts(new Date());
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dia = dias[partes.find((p) => p.type === "weekday")?.value];
  const hora = Number(partes.find((p) => p.type === "hour")?.value);
  return { dia, hora };
}

function actualizarEstado() {
  if (!estadoClinica) return;
  let ahora;
  try {
    ahora = horaEnLima();
  } catch {
    return;
  }
  if (ahora.dia === undefined || Number.isNaN(ahora.hora)) return;

  const abreHoy = HORARIO.diasAbiertos.includes(ahora.dia);
  const abierto = abreHoy && ahora.hora >= HORARIO.apertura && ahora.hora < HORARIO.cierre;
  let texto;

  if (abierto) {
    texto = "Abierto ahora · hasta las 7:00 p. m.";
  } else if (abreHoy && ahora.hora < HORARIO.apertura) {
    texto = "Cerrado · abre hoy a las 9:00 a. m.";
  } else if (ahora.dia === 6 || ahora.dia === 0) {
    texto = "Cerrado · abre el lunes, 9:00 a. m.";
  } else {
    texto = "Cerrado · abre mañana, 9:00 a. m.";
  }

  estadoClinica.textContent = texto;
  estadoClinica.classList.toggle("estado-abierto", abierto);
  estadoClinica.classList.toggle("estado-cerrado", !abierto);
}

actualizarEstado();

btnAgenda?.addEventListener("click", () => {
  abrirWhatsApp(MENSAJE_GENERAL);
});

btnCitaHero?.addEventListener("click", () => {
  abrirWhatsApp(MENSAJE_GENERAL);
});

/* ---------- Menú móvil ---------- */

function cerrarMenuMovil() {
  if (!navPrincipal || !btnMenu) return;
  navPrincipal.classList.remove("activo");
  btnMenu.setAttribute("aria-expanded", "false");
  btnMenu.setAttribute("aria-label", "Abrir menú de navegación");
}

if (btnMenu && navPrincipal) {
  btnMenu.addEventListener("click", () => {
    const estaAbierto = navPrincipal.classList.toggle("activo");
    btnMenu.setAttribute("aria-expanded", String(estaAbierto));
    btnMenu.setAttribute("aria-label", estaAbierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  });

  navPrincipal.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenuMovil);
  });
}

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && navPrincipal?.classList.contains("activo")) {
    cerrarMenuMovil();
    btnMenu?.focus();
  }
});

/* ---------- Formulario ---------- */

function marcarError(campo, elementoError, mensaje) {
  if (!campo) return;
  campo.classList.add("invalido");
  campo.setAttribute("aria-invalid", "true");
  if (elementoError) elementoError.textContent = mensaje;
}

function limpiarError(campo, elementoError) {
  if (!campo) return;
  campo.classList.remove("invalido");
  campo.removeAttribute("aria-invalid");
  if (elementoError) elementoError.textContent = "";
}

inputNombre?.addEventListener("input", () => {
  if (inputNombre.value.trim()) limpiarError(inputNombre, errorNombre);
});

selectServicio?.addEventListener("change", () => {
  if (selectServicio.value) limpiarError(selectServicio, errorServicio);
});

formCita?.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = inputNombre ? inputNombre.value.replace(/\s+/g, " ").trim().slice(0, 80) : "";
  const servicio = selectServicio ? selectServicio.value : "";
  const servicioValido = SERVICIOS.some((item) => item.titulo === servicio);
  const nombreValido = nombre.length >= 2;

  if (nombreValido) {
    limpiarError(inputNombre, errorNombre);
  } else {
    marcarError(inputNombre, errorNombre, "Escribe tu nombre (al menos 2 letras).");
  }

  if (servicioValido) {
    limpiarError(selectServicio, errorServicio);
  } else {
    marcarError(selectServicio, errorServicio, "Elige un tratamiento de la lista.");
  }

  if (!nombreValido) {
    inputNombre?.focus();
    return;
  }
  if (!servicioValido) {
    selectServicio?.focus();
    return;
  }

  abrirWhatsApp(`Hola Mathias, soy ${nombre}. Probé tu demo ${NOMBRE_DEMO} con el tratamiento «${servicio}» y me gustaría saber más sobre tus servicios de desarrollo web.`);
});

/* ---------- Mapa bajo demanda ---------- */

btnCargarMapa?.addEventListener("click", () => {
  if (!contenedorMapa) return;
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.google.com/maps?q=Av.+Javier+Prado+Este,+San+Isidro,+Lima&output=embed";
  iframe.title = "Mapa de ubicación de Clínica Dental Sonrisa Clara en San Isidro, Lima";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  contenedorMapa.replaceChildren(iframe);
});

/* ---------- Aparición suave al hacer scroll ----------
   El contenido es visible por defecto: solo se oculta si este script
   corre, el navegador soporta IntersectionObserver y la persona no pidió
   reducir el movimiento. Los elementos que ya están en pantalla no se ocultan. */

function activarRevelado() {
  if (prefiereMenosMovimiento.matches || !("IntersectionObserver" in window)) return;

  const elementos = Array.from(document.querySelectorAll(".revelar"));
  const alturaVisible = window.innerHeight;
  const pendientes = elementos.filter((el) => el.getBoundingClientRect().top > alturaVisible * 0.92);
  if (pendientes.length === 0) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.remove("revelar-pendiente");
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  pendientes.forEach((el) => {
    el.classList.add("revelar-pendiente");
    observador.observe(el);
  });

  // Si un salto (por ejemplo, un enlace del menú) pasa de largo un elemento,
  // también se muestra para que nada quede oculto por encima de la pantalla.
  let programado = false;
  function revisarSaltados() {
    programado = false;
    const restantes = document.querySelectorAll(".revelar-pendiente");
    if (restantes.length === 0) {
      window.removeEventListener("scroll", alHacerScroll);
      return;
    }
    restantes.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.remove("revelar-pendiente");
        observador.unobserve(el);
      }
    });
  }
  function alHacerScroll() {
    if (programado) return;
    programado = true;
    requestAnimationFrame(revisarSaltados);
  }
  window.addEventListener("scroll", alHacerScroll, { passive: true });
}

activarRevelado();

/* ---------- Botón flotante: se oculta mientras el hero está en pantalla ----------
   El hero ya tiene sus propios botones de WhatsApp; así el flotante no los tapa. */

const btnFlotante = document.querySelector(".btn-whatsapp-flotante");
const hero = document.getElementById("inicio");

if (btnFlotante && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entrada]) => {
      btnFlotante.classList.toggle("flotante-oculto", entrada.isIntersecting);
    },
    { threshold: 0.15 }
  ).observe(hero);
}

/* ---------- Botón de modo claro / oscuro ---------- */

const btnTema = document.getElementById("btn-tema");
const raiz = document.documentElement;
const consultaOscuro = window.matchMedia("(prefers-color-scheme: dark)");

function preferenciaGuardada() {
  try {
    return localStorage.getItem("tema");
  } catch {
    return null;
  }
}

function aplicarTema(tema) {
  raiz.setAttribute("data-tema", tema);
  btnTema?.setAttribute("aria-label", tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro");
}

if (btnTema) {
  aplicarTema(raiz.getAttribute("data-tema") === "oscuro" ? "oscuro" : "claro");

  btnTema.addEventListener("click", () => {
    const nuevo = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
    aplicarTema(nuevo);
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      /* Sin almacenamiento disponible: el cambio dura solo esta visita */
    }
  });

  // Si la persona no eligió un tema, la página sigue los cambios del sistema
  consultaOscuro.addEventListener("change", (evento) => {
    if (!preferenciaGuardada()) aplicarTema(evento.matches ? "oscuro" : "claro");
  });
}
