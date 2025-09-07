// js/cart.js

// Función para obtener el carrito del localStorage o inicializarlo vacío
function getCart() {
  return JSON.parse(localStorage.getItem('carrito')) || [];
}

// Función para guardar el carrito en el localStorage
function saveCart(cart) {
  localStorage.setItem('carrito', JSON.stringify(cart));
}

// Función para agregar un producto al carrito
function addProductToCart(product) {
  let cart = getCart();
  const productInCart = cart.find(p => p.nombre === product.nombre);

  if (productInCart) {
    productInCart.cantidad += 1;
  } else {
    cart.push({ ...product, cantidad: 1 });
  }

  saveCart(cart);
  Swal.fire({
  title: "Producto Agregado",
  
  icon: "success"
});
}

// Función para renderizar el carrito en la página de carrito.html
function renderCart() {
  const cartBody = document.getElementById('cart-body');
  const cartTotalElement = document.getElementById('cart-total');
  
  if (!cartBody || !cartTotalElement) {
    return; // Evita errores si no estamos en la página del carrito
  }

  let cart = getCart();
  cartBody.innerHTML = ''; // Limpia el cuerpo de la tabla
  let total = 0;

  cart.forEach(item => {
    const row = document.createElement('tr');
    const itemTotal = item.precio * item.cantidad;
    total += itemTotal;

    row.innerHTML = `
      <td>${item.nombre}</td>
      <td>
        <div class="d-flex align-items-center">
          <button class="btn btn-sm btn-outline-secondary me-2 decrease-quantity" data-name="${item.nombre}">-</button>
          <span>${item.cantidad}</span>
          <button class="btn btn-sm btn-outline-secondary ms-2 increase-quantity" data-name="${item.nombre}">+</button>
        </div>
      </td>
      <td>$${item.precio.toLocaleString('es-CL')}</td>
      <td>$${itemTotal.toLocaleString('es-CL')}</td>
      <td>
        <button class="btn btn-sm btn-danger remove-item" data-name="${item.nombre}">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    `;
    cartBody.appendChild(row);
  });

  cartTotalElement.textContent = `$${total.toLocaleString('es-CL')}`;

  // Agrega los event listeners después de crear los elementos
  document.querySelectorAll('.increase-quantity').forEach(btn => {
    btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.name, 1));
  });
  document.querySelectorAll('.decrease-quantity').forEach(btn => {
    btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.name, -1));
  });
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', (e) => removeItem(e.target.closest('button').dataset.name));
  });
}

// Función para actualizar la cantidad de un producto
function updateQuantity(productName, delta) {
  let cart = getCart();
  const product = cart.find(p => p.nombre === productName);
  if (product) {
    product.cantidad += delta;
    if (product.cantidad <= 0) {
      // Elimina el producto si la cantidad llega a 0
      cart = cart.filter(p => p.nombre !== productName);
    }
  }
  saveCart(cart);
  renderCart(); // Vuelve a renderizar el carrito
}

// Función para eliminar un producto del carrito
function removeItem(productName) {
  let cart = getCart();
  cart = cart.filter(p => p.nombre !== productName);
  saveCart(cart);
  renderCart();
}

// Función para vaciar el carrito
function clearCart() {
  localStorage.removeItem('carrito');
  renderCart();
  Swal.fire({
  title: "Carrito Eliminado",
  
  icon: "success"
});
}

// Inicializa los listeners para la página de productos
document.addEventListener('DOMContentLoaded', () => {
  const addToCartButtons = document.querySelectorAll('.agregar-carrito');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', e => {
      e.preventDefault();
      const product = JSON.parse(button.getAttribute('data-producto'));
      addProductToCart(product);
    });
  });

  // Inicializa los listeners para la página de carrito
  const clearCartButton = document.getElementById('clear-cart');
  if (clearCartButton) {
    clearCartButton.addEventListener('click', clearCart);
    renderCart(); // Renderiza el carrito al cargar la página
  }
});