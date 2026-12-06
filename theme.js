/* Aplica el tema antes de que se pinte la página, para evitar un parpadeo.
   Usa la preferencia guardada por la persona; si no hay, la del sistema. */
(function () {
  var guardado = null;
  try {
    guardado = localStorage.getItem("tema");
  } catch (error) {
    guardado = null;
  }

  var sistemaOscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var tema = guardado === "claro" || guardado === "oscuro" ? guardado : sistemaOscuro ? "oscuro" : "claro";
  document.documentElement.setAttribute("data-tema", tema);
})();

