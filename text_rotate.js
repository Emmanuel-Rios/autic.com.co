const words = ["tu negocio", "tus procesos", "tu tiempo", "tus ventas"];
  const changingWordElement = document.querySelector(".changing-word");

  let index = 0;

  function changeWord() {
    // Crear nuevo span para la animación
    const span = document.createElement("span");
    span.textContent = words[index];
    
    // Limpiar contenido anterior y agregar el nuevo con animación
    changingWordElement.innerHTML = "";
    changingWordElement.appendChild(span);
    
    // Avanzar al siguiente índice
    index = (index + 1) % words.length;
  }

  // Cambiar palabra cada 2 segundos
  changeWord();
  setInterval(changeWord, 2000);