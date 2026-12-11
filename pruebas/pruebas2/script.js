document.body.addEventListener("click", (e) => {
  const botonClickeado = e.target.closest("button");
  if (botonClickeado) {
    if ((botonClickeado.id = "btn")) {
      const parrafo = document.querySelector(".texto");
      if (parrafo) {
        parrafo.classList.toggle("ocultar");
      }
    }
  }
});
