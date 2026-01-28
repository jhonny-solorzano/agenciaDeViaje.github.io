document.addEventListener("DOMContentLoaded", () => {
  const botonesContactar = document.querySelectorAll(".btn-contactar");
  const modalContacto = document.getElementById("modal-contacto");
  const cerrarContacto = document.getElementById("cerrar-contacto");

  // Abrir modal al dar clic en cualquier botón "Contáctame"
  botonesContactar.forEach(boton => {
    boton.addEventListener("click", () => {
      modalContacto.classList.remove("oculto");
    });
  });

  // Cerrar modal con la X
  cerrarContacto.addEventListener("click", () => {
    modalContacto.classList.add("oculto");
  });

  // Cerrar modal haciendo clic fuera del contenido
  modalContacto.addEventListener("click", (e) => {
    if (e.target === modalContacto) {
      modalContacto.classList.add("oculto");
    }
  });
});

//menu hamburguesa 

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");

  menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("show");
  });
});


// Obtener elementos modal del boton referencia bibliografica
const modal = document.getElementById("modal");
const btn = document.getElementById("btnReferencias");
const cerrar = document.querySelector(".cerrar");

// Abrir modal al hacer clic en el botón
btn.addEventListener("click", () => {
  modal.style.display = "block";
});

// Cerrar modal al hacer clic en la X
cerrar.addEventListener("click", () => {
  modal.style.display = "none";
});

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


    // 2. Control de estado de sesión
    const sesionActiva = localStorage.getItem('sesionActiva');
    
    // Capturamos todos los elementos del menú
    const navLogin = document.getElementById('nav-login');
    const navLogout = document.getElementById('nav-logout');
    const navViajes = document.getElementById('nav-viajes');
    const navReserva = document.getElementById('nav-reserva');

    if (sesionActiva === 'true') {
        // USUARIO LOGUEADO: Mostramos opciones de viaje y cerrar sesión
        if(navLogin) navLogin.style.display = 'none';
        if(navLogout) navLogout.style.display = 'block';
        if(navViajes) navViajes.style.display = 'block';
        if(navReserva) navReserva.style.display = 'block';
    } else {
        // USUARIO NO LOGUEADO: Solo inicio, nosotros y login
        if(navLogin) navLogin.style.display = 'block';
        if(navLogout) navLogout.style.display = 'none';
    }

// Función cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('sesionActiva');
    localStorage.removeItem('nombreCompleto');
    // Al cerrar sesión, volvemos al index para que se oculten los links protegidos
    window.location.href = "index.html"; 
}