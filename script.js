const TELEFONO_WHATSAPP = "51999999999";
 
const SERVICIOS = [
  {
    titulo: "Limpieza Dental",
    descripcion: "Eliminación profunda de sarro y placa bacteriana con ultrasonido.",
    precio: "S/ 120",
    duracion: "45 minutos"
  },
  {
    titulo: "Ortodoncia",
    descripcion: "Brackets estéticos y alineadores invisibles personalizados.",
    precio: "Desde S/ 180 / mes",
    duracion: "Evaluación inicial de 40 min"
  },
  {
    titulo: "Blanqueamiento",
    descripcion: "Aclara varios tonos tu sonrisa de forma segura sin sensibilidad.",
    precio: "S/ 280",
    duracion: "1 hora"
  },
  {
    titulo: "Implantes",
    descripcion: "Recupera piezas dentales con titanio biocompatible de alta precisión.",
    precio: "Desde S/ 1,400",
    duracion: "Según diagnóstico"
  }
];
 
const contenedorServicios = document.getElementById("contenedor-servicios");
const selectServicio = document.getElementById("select-servicio");
const btnMenu = document.getElementById("btn-menu");
const navPrincipal = document.getElementById("nav-principal");
const modal = document.getElementById("modal-servicio");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const btnElegirServicio = document.getElementById("btn-elegir-servicio");
const formCita = document.getElementById("form-cita");
const inputNombre = document.getElementById("input-nombre");
const errorNombre = document.getElementById("error-nombre");
const errorServicio = document.getElementById("error-servicio");
const btnCitaHero = document.getElementById("btnCita");
const toastEl = document.getElementById("toast");
 
const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
 
let servicioSeleccionadoActual = "";
let ultimoElementoEnfocado = null;
let timeoutToast = null;
 
function mostrarToast(mensaje) {
  if (!toastEl) return;
  toastEl.textContent = mensaje;
  toastEl.classList.remove("oculto");
 
  clearTimeout(timeoutToast);
  timeoutToast = setTimeout(() => {
    toastEl.classList.add("oculto");
  }, 4000);
}
 
function renderizarServicios() {
  if (!contenedorServicios || !selectServicio) return;
 
  const fragmentoTarjetas = document.createDocumentFragment();
  const fragmentoOpciones = document.createDocumentFragment();
 
  SERVICIOS.forEach((servicio, indice) => {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "tarjeta";
    tarjeta.dataset.indice = String(indice);
 
    const titulo = document.createElement("h3");
    titulo.textContent = servicio.titulo;
 
    const descripcion = document.createElement("p");
    descripcion.textContent = servicio.descripcion;
 
    const verMas = document.createElement("span");
    verMas.className = "ver-mas";
    verMas.textContent = "Ver precio y duración";
 
    tarjeta.append(titulo, descripcion, verMas);
    fragmentoTarjetas.appendChild(tarjeta);
 
    const opcion = document.createElement("option");
    opcion.value = servicio.titulo;
    opcion.textContent = servicio.titulo;
    fragmentoOpciones.appendChild(opcion);
  });
 
  contenedorServicios.replaceChildren(fragmentoTarjetas);
  selectServicio.appendChild(fragmentoOpciones);
}
 
renderizarServicios();
 
function cerrarMenuMovil() {
  if (!navPrincipal || !btnMenu) return;
  navPrincipal.classList.remove("activo");
  btnMenu.setAttribute("aria-expanded", "false");
}
 
if (btnMenu && navPrincipal) {
  btnMenu.addEventListener("click", () => {
    const estaAbierto = navPrincipal.classList.toggle("activo");
    btnMenu.setAttribute("aria-expanded", String(estaAbierto));
  });
 
  navPrincipal.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenuMovil);
  });
}
 
function abrirModal(indice, disparador) {
  if (!modal || !btnCerrarModal) return;
 
  const idx = Number(indice);
  const servicio = SERVICIOS[idx];
  if (!servicio) return;
 
  ultimoElementoEnfocado = disparador;
  servicioSeleccionadoActual = servicio.titulo;
 
  const modalTitulo = document.getElementById("modal-titulo");
  const modalDescripcion = document.getElementById("modal-descripcion");
  const modalPrecio = document.getElementById("modal-precio");
  const modalDuracion = document.getElementById("modal-duracion");
 
  if (modalTitulo) modalTitulo.textContent = servicio.titulo;
  if (modalDescripcion) modalDescripcion.textContent = servicio.descripcion;
  if (modalPrecio) modalPrecio.textContent = servicio.precio;
  if (modalDuracion) modalDuracion.textContent = servicio.duracion;
 
  modal.classList.remove("oculto");
  modal.setAttribute("aria-hidden", "false");
  btnCerrarModal.focus();
}
 
function cerrarModal() {
  if (!modal) return;
  modal.classList.add("oculto");
  modal.setAttribute("aria-hidden", "true");
 
  if (ultimoElementoEnfocado && typeof ultimoElementoEnfocado.focus === "function") {
    ultimoElementoEnfocado.focus();
    ultimoElementoEnfocado = null;
  }
}
 
if (contenedorServicios) {
  contenedorServicios.addEventListener("click", (evento) => {
    const tarjeta = evento.target.closest(".tarjeta");
    if (!tarjeta) return;
    abrirModal(tarjeta.dataset.indice, tarjeta);
  });
}
 
if (btnCerrarModal) {
  btnCerrarModal.addEventListener("click", cerrarModal);
}
 
if (modal) {
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      cerrarModal();
    }
  });
}
 
function atraparFocoEnModal(evento) {
  if (evento.key !== "Tab" || !modal || modal.classList.contains("oculto")) return;
 
  const enfocables = modal.querySelectorAll("button:not([disabled])");
  if (enfocables.length === 0) return;
 
  const primero = enfocables[0];
  const ultimo = enfocables[enfocables.length - 1];
  const dentroDelModal = modal.contains(document.activeElement);
 
  if (evento.shiftKey && (document.activeElement === primero || !dentroDelModal)) {
    evento.preventDefault();
    ultimo.focus();
  } else if (!evento.shiftKey && (document.activeElement === ultimo || !dentroDelModal)) {
    evento.preventDefault();
    primero.focus();
  }
}
 
document.addEventListener("keydown", (evento) => {
  atraparFocoEnModal(evento);
 
  if (evento.key === "Escape") {
    if (modal && !modal.classList.contains("oculto")) {
      cerrarModal();
    } else if (navPrincipal && navPrincipal.classList.contains("activo")) {
      cerrarMenuMovil();
      btnMenu?.focus();
    }
  }
});
 
if (btnElegirServicio) {
  btnElegirServicio.addEventListener("click", () => {
    if (servicioSeleccionadoActual && selectServicio) {
      selectServicio.value = servicioSeleccionadoActual;
      limpiarError(selectServicio, errorServicio);
    }
    cerrarModal();
    document.getElementById("contacto")?.scrollIntoView({
      behavior: prefiereMenosMovimiento.matches ? "auto" : "smooth"
    });
    inputNombre?.focus({ preventScroll: true });
  });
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
 
function marcarError(campo, elementoError, mensaje) {
  if (!campo) return;
  campo.classList.add("invalido");
  campo.setAttribute("aria-invalid", "true");
  if (elementoError) {
    elementoError.textContent = mensaje;
  }
}
 
function limpiarError(campo, elementoError) {
  if (!campo) return;
  campo.classList.remove("invalido");
  campo.removeAttribute("aria-invalid");
  if (elementoError) {
    elementoError.textContent = "";
  }
}
 
if (inputNombre) {
  inputNombre.addEventListener("input", () => {
    if (inputNombre.value.trim()) {
      limpiarError(inputNombre, errorNombre);
    }
  });
}
 
if (selectServicio) {
  selectServicio.addEventListener("change", () => {
    if (selectServicio.value) {
      limpiarError(selectServicio, errorServicio);
    }
  });
}
 
if (btnCitaHero) {
  btnCitaHero.addEventListener("click", () => {
    abrirWhatsApp("Hola, quisiera agendar una cita en Clínica Dental Sonrisa Clara.");
  });
}
 
if (formCita) {
  formCita.addEventListener("submit", (evento) => {
    evento.preventDefault();
 
    const nombre = inputNombre
      ? inputNombre.value.replace(/\s+/g, " ").trim().slice(0, 80)
      : "";
    const servicio = selectServicio ? selectServicio.value : "";
    const servicioValido = SERVICIOS.some((item) => item.titulo === servicio);
    let esValido = true;
 
    if (!nombre || nombre.length < 2) {
      marcarError(inputNombre, errorNombre, "Escribe tu nombre (al menos 2 letras).");
      esValido = false;
    } else {
      limpiarError(inputNombre, errorNombre);
    }
 
    if (!servicioValido) {
      marcarError(selectServicio, errorServicio, "Elige un tratamiento de la lista.");
      esValido = false;
    } else {
      limpiarError(selectServicio, errorServicio);
    }
 
    if (!esValido) {
      if ((!nombre || nombre.length < 2) && inputNombre) {
        inputNombre.focus();
      } else if (selectServicio) {
        selectServicio.focus();
      }
      return;
    }
 
    const mensajePersonalizado = `Hola, soy ${nombre} y quisiera agendar una cita para ${servicio} en Clínica Dental Sonrisa Clara.`;
    abrirWhatsApp(mensajePersonalizado);
  });
}
 
const contenedorMapa = document.getElementById("contenedor-mapa");
const btnCargarMapa = document.getElementById("btn-cargar-mapa");
 
if (contenedorMapa && btnCargarMapa) {
  btnCargarMapa.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.google.com/maps?q=Av.+Javier+Prado+Este,+San+Isidro,+Lima&output=embed";
    iframe.title = "Mapa de ubicación de Clínica Dental Sonrisa Clara en San Isidro, Lima";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    contenedorMapa.replaceChildren(iframe);
  });
}
 