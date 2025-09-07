(function(){
    const form = document.getElementById('registroFormulario');
    const alerta = document.getElementById('alerta');
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const mensajeInput = document.getElementById('mensaje');

    function setOk(el) {
        el.classList.remove('is-invalid');
        el.classList.add('is-valid');
    }

    function setError(el, msg){
        el.classList.remove('is-valid');
        el.classList.add('is-invalid');
        const fb = el.parentElement.querySelector('.invalid-feedback');
        if (fb && msg) fb.textContent = msg;
    }

    function validarNombre() {
        const value = nombreInput.value.trim();
        if (value.length < 3) {
            setError(nombreInput, 'El nombre debe tener al menos 3 caracteres.');
            return false;
        }
        setOk(nombreInput);
        return true;
    }

    function validarEmail() {
        const value = emailInput.value.trim();
        const rx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!rx.test(value)) {
            setError(emailInput, 'El email no es válido.');
            return false;
        }
        setOk(emailInput);
        return true;
    }

    function validarMensaje() {
        const value = mensajeInput.value.trim();
        if (value.length < 10) {
            setError(mensajeInput, 'El mensaje debe tener al menos 10 caracteres.');
            return false;
        }
        setOk(mensajeInput);
        return true;
    }

    nombreInput.addEventListener('input', validarNombre);
    emailInput.addEventListener('input', validarEmail);
    mensajeInput.addEventListener('input', validarMensaje);

    // Manejar el envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alerta.innerHTML = '';
        const ok = validarNombre() && validarEmail() && validarMensaje();
        if (ok) {
            alerta.innerHTML = '<div class="alert alert-success" role="alert">Formulario enviado con éxito.</div>';
        } else {
            alerta.innerHTML = '<div class="alert alert-danger" role="alert">Por favor, corrige los errores en el formulario.</div>';
            const firstinvalid = form.querySelector('.is-invalid');
            if (firstinvalid) firstinvalid.focus();
        }
    });
})();