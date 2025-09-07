(function() {
  const usuarios = [
    { email: "a@huerto.cl", password: "admin123", tipo: "admin" },
    { email: "u@huerto.cl", password: "usuario123", tipo: "usuario" }
  ];

  document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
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
      if (value.length < 1) {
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
      if (!ok) {
        alerta.innerHTML = '<div class="alert alert-danger" role="alert">Por favor, corrige los errores en el formulario.</div>';
        return;
      }

      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const usuario = usuarios.find(u => u.email === email && u.password === password);

      if (usuario) {
        alerta.innerHTML = '<div class="alert alert-success" role="alert">¡Inicio de sesión exitoso!</div>';
        setTimeout(function() {
          if (usuario.tipo === "admin") {
            window.location.href = "admin.html";
          } else {
            window.location.href = "perfil.html";
          }
        }, 1200);
      } else {
        alerta.innerHTML = '<div class="alert alert-danger" role="alert">Usuario o contraseña incorrectos.</div>';
      }
    });
  });
})();