export const eventoParraro = () => {
  document.body.addEventListener("click", (e) => {
    const btnClickeado = e.target.closest("button");
    if (btnClickeado) {
      if (btnClickeado.id === "btn") {
        const parrafo = document.querySelector("#parrafo");
        if (parrafo) {
          parrafo.classList.toggle("ocultar");
        }
      }
    }
  });
};
