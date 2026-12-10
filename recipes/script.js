document.body.addEventListener("click", (event) => {
  const elementoClickeado = event.target;

  // ==================== SECCIÓN HAMBURGUESA ====================
  if (elementoClickeado.id === "btn-ingredientes") {
    const contenedor = document.querySelector("#contenedor-ingredientes");
    if (contenedor) {
      contenedor.classList.toggle("ocultar");
      console.log("se hizo clic en el boton de ingredientes, hamburguesa");
    }
  } else if (elementoClickeado.id === "btn-pasos") {
    const contenedor = document.querySelector("#contenedor-pasos");
    if (contenedor) {
      contenedor.classList.toggle("ocultar");
      console.log("se hizo clic en el boton de pasos, hamburguesa");
    }
  }

  // ==================== SECCIÓN LASAÑA ====================
  else if (elementoClickeado.id === "btn-ingredientes-lasagna") {
    const contenedor = document.querySelector(
      "#container-ingredientes-lasagna",
    );
    if (contenedor) {
      contenedor.classList.toggle("ocultar");
      console.log("se hizo clic en el boton de ingredientes, lasagna");
    }
  } else if (elementoClickeado.id === "btn-lasagna-pasos") {
    const contenedor = document.querySelector("#container-lasagna-pasos");
    if (contenedor) {
      contenedor.classList.toggle("ocultar");
      console.log("se hizo clic en el boton de pasos, lasagna");
    }
  }

  // ==================== SECCIÓN PIZZA ====================
  else if (elementoClickeado.id === "btn-ingredientes-pizza") {
    const contenedor = document.querySelector("#container-ingredientes-pizza");
    if (contenedor) {
      contenedor.classList.toggle("ocultar");
      console.log("se hizo clic en el boton de ingredientes, pizza");
    }
  } else if (elementoClickeado.id === "btn-pasos-pizza") {
    const contenedor = document.querySelector("#container-pasos-pizza");
    if (contenedor) {
      contenedor.classList.toggle("ocultar");
      console.log("se hizo clic en el boton de pasos, pizza");
    }
  }
});
