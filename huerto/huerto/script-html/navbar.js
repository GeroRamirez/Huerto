document.addEventListener("DOMContentLoaded", () => {
  const navbar = `
<nav class="navbar navbar-expand-lg">

  <div class="container-fluid">
    <img src="../../images/logo_circulo.png" class="logo_circulo" alt="logo" style="max-width: 120px; height: auto; border-radius: 100%;">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" 
      aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="index.html">Inicio</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="productos.html">Productos</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="carrito.html">Carrito</a>
        </li>
        <li class="nav-item">
          
        </li>
        <li class="nav-item">
          <a class="nav-link" href="blog.html">Blog</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="masDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Más
          </a>
          <ul class="dropdown-menu" aria-labelledby="masDropdown">
            <li><a class="dropdown-item" href="formulario.html">Contáctanos <span style="color:#FFD700;">●</span></a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="resenias.html">Reseñas</a></li>
            <li><hr class="dropdown-divider"></li>
            
          </ul>
        </li>
      </ul>
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="perfilDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
          <img src="../../images/logo-perfil.jpg" class="logo_circulo" alt="logo" style="max-width: 30px; height: auto; border-radius: 100%;">
            Perfil</a>
          <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="perfilDropdown">
            <li><a class="dropdown-item" href="perfil.html">Mi perfil</a></li>
            <li><a class="dropdown-item" href="registro.html">Registrarse</a></li>
            <li><a class="dropdown-item" href="login.html">Iniciar Sesión</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>`;
const footer = `
    <footer class="bg-dark py-3">
        <div class="container-fluid">
            <div class="row align-items-center">
                <div class="col-md-12 text-center d-flex justify-content-center align-items-center flex-wrap">
                    <h5 class="my-2 me-4">Síguenos:</h5>
                    <a href="www.facebook.com" class="mx-3" target="_blank" aria-label="Instagram">
                        <i class="text-primary bi bi-facebook"></i>
                    </a>
                    <a href="#" class="mx-3" target="_blank" aria-label="Twitter">
                        <i class="bi bi-whatsapp"></i>
                    </a>
                    <a href="#" class="mx-3" target="_blank" aria-label="Facebook">
                        <i class="text-danger-emphasis bi bi-instagram"></i>
                    </a>
                    <a href="mailto:tu_email@ejemplo.com" class="mx-3" aria-label="Correo electrónico">
                        <i class="fas fa-envelope fa-2x"></i>
                    </a>
                </div>
            </div>
            
            <hr class="my-2">

            <div class="row">
                <div class="col-md-12 text-center">
                    <p class="small mb-0">
                        &copy; 2025 Nombre de la Empresa. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </div>
    </footer>
    `;

  document.getElementById("navbar-container").innerHTML = navbar;
  document.body.insertAdjacentHTML('beforeend', footer);
});
