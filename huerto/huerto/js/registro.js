(function() {
 

  // Validación de registro
  document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroUsuario');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const alerta = document.getElementById('alerta');

    function validarEmail() {
      const value = emailInput.value.trim();
      const rx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!rx.test(value)) {
        emailInput.classList.add('is-invalid');
        emailInput.classList.remove('is-valid');
        return false;
      }
      emailInput.classList.remove('is-invalid');
      emailInput.classList.add('is-valid');
      return true;
    }

    function validarPassword() {
      const value = passwordInput.value;
      const rx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
      if (!rx.test(value)) {
        passwordInput.classList.add('is-invalid');
        passwordInput.classList.remove('is-valid');
        return false;
      }
      passwordInput.classList.remove('is-invalid');
      passwordInput.classList.add('is-valid');
      return true;
    }

    emailInput.addEventListener('input', validarEmail);
    passwordInput.addEventListener('input', validarPassword);

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alerta.innerHTML = '';
      const ok = validarEmail() && validarPassword();
      if (ok) {
        alerta.innerHTML = '<div class="alert alert-success" role="alert">¡Registro exitoso!</div>';
        window.location.href = 'login.html';
        2000;
      } else {
        alerta.innerHTML = '<div class="alert alert-danger" role="alert">Por favor, corrige los errores en el formulario.</div>';
      }
    });
  });
})();