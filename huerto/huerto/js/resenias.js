const form = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const comentario = document.getElementById("comentario").value;
  const estrellas = document.getElementById("estrellas").value;

  const reviewItem = document.createElement("div");
  reviewItem.classList.add("list-group-item", "list-group-item-action", "mb-2", "shadow-sm", "rounded");

  reviewItem.innerHTML = `
    <h5 class="mb-1">${nombre} <small class="text-warning">${"⭐".repeat(estrellas)}</small></h5>
    <p class="mb-1">${comentario}</p>
    <small class="text-muted">Hace un momento</small>
  `;

  reviewsList.prepend(reviewItem);
  form.reset();
});

(function() {
    // 1. Obtener los elementos del DOM.
    // **Corregido:** Usamos los IDs que corresponden a tu HTML.
    const formResenia = document.getElementById('reviewForm');
    const nombreInput = document.getElementById('nombre');
    const comentarioInput = document.getElementById('comentario');
    const calificacionInput = document.getElementById('estrellas');
    // **Nota:** No necesitas 'alertaResenia' si la validación se maneja con clases de Bootstrap.

    // 2. Funciones para manejar los estilos de validación (usando Bootstrap).
    function setOk(el) {
        el.classList.remove('is-invalid');
        el.classList.add('is-valid');
    }

    function setError(el, msg) {
        el.classList.remove('is-valid');
        el.classList.add('is-invalid');
        const feedback = el.parentElement.querySelector('.invalid-feedback');
        // **Mejora:** Crea el elemento si no existe para evitar errores.
        if (!feedback) {
            const newFeedback = document.createElement('div');
            newFeedback.className = 'invalid-feedback';
            el.parentElement.appendChild(newFeedback);
            newFeedback.textContent = msg;
        } else {
            feedback.textContent = msg;
        }
    }

    // 3. Funciones de validación individuales.
    function validarNombre() {
        const value = nombreInput.value.trim();
        if (value.length < 3) {
            setError(nombreInput, 'El nombre debe tener al menos 3 caracteres.');
            return false;
        }
        setOk(nombreInput);
        return true;
    }

    function validarComentario() {
        const value = comentarioInput.value.trim();
        if (value.length < 10) {
            setError(comentarioInput, 'El mensaje debe tener al menos 10 caracteres.');
            return false;
        }
        setOk(comentarioInput);
        return true;
    }

    function validarCalificacion() {
        const value = calificacionInput.value;
        if (value === "") {
            setError(calificacionInput, 'Por favor, selecciona una calificación.');
            return false;
        }
        setOk(calificacionInput);
        return true;
    }

    // 4. Lógica de validación en tiempo real.
    // Ahora usamos el evento 'input' para una retroalimentación más rápida.
    nombreInput.addEventListener('input', validarNombre);
    comentarioInput.addEventListener('input', validarComentario);
    calificacionInput.addEventListener('change', validarCalificacion);

    // 5. Manejar el envío del formulario.
    formResenia.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validar todos los campos y almacenar el resultado.
        // **Importante:** Almacenar los resultados en variables asegura que todas las validaciones se ejecuten,
        // incluso si la primera falla.
        const nombreValido = validarNombre();
        const comentarioValido = validarComentario();
        const calificacionValida = validarCalificacion();

        // Si todos los campos son válidos, limpia el formulario.
        if (nombreValido && comentarioValido && calificacionValida) {
            alert('¡Gracias por tu reseña! Ha sido enviada con éxito.'); // Reemplaza la alerta
            formResenia.reset();
            nombreInput.classList.remove('is-valid');
            comentarioInput.classList.remove('is-valid');
            calificacionInput.classList.remove('is-valid');
        } else {
            // Si hay errores, enfoca el primer campo inválido.
            const firstInvalid = formResenia.querySelector('.is-invalid');
            if (firstInvalid) {
                firstInvalid.focus();
            }
        }
    });
})();