document.addEventListener("DOMContentLoaded", () => {
  const metodo = localStorage.getItem("metodoTransporte");
  const titulo = document.getElementById("tituloTransporte");
  const lista = document.getElementById("listaTransportes");

  const modal = document.getElementById("modalTransporte");
  const cerrar = document.getElementById("cerrarModal");
  const modalTitulo = document.getElementById("modalTitulo");
  const modalCaracteristicas = document.getElementById("modalCaracteristicas");
  const confirmarBtn = document.getElementById("confirmarTransporte");

  const transportes = {
    "Aéreo": [
      { nombre: "Avioneta", precio: "$300", img: "img/avione.jpg" },
      { nombre: "Avión", precio: "$500", img: "img/avion.jpg" }
    ],
    "Terrestre": [
      { nombre: "Limusina Ejecutiva", precio: "$320", img: "img/limusina-inicio.jpg" },
      { nombre: "Minivan Familiar", precio: "$150", img: "img/Minivan Familiar-inicio.jpg" },
      { nombre: "Bus Turístico", precio: "$50", img: "img/Bus Turístico-inicio.jpg" },
      { nombre: "Moto Urbana", precio: "$20", img: "img/Moto Urbana-inicio.jpg" },
      { nombre: "Taxi", precio: "$80", img: "img/taxi.jpg" }
    ],
    "Acuático": [
      { nombre: "Moto de Agua", precio: "$200", img: "img/moto_de_agua.jpg" },
      { nombre: "Lancha Rápida", precio: "$280", img: "img/lancha-rapidass.jpg" },
      { nombre: "Barco", precio: "$300", img: "img/barco.jpg" }
    ]
  };

  const caracteristicas = {
    "Limusina Ejecutiva": ["Chofer privado","Asientos de cuero","WiFi a bordo","Pantallas LED","Climatización personalizada","Bar incluido","Capacidad para 6 personas","Atención VIP"],
    "Avioneta": ["Capacidad para 4 pasajeros","Vuelo panorámico","Piloto certificado","Cabina ligera","Ventanas amplias","Velocidad media 250 km/h","Ideal para traslados cortos","Seguridad garantizada"],
    "Avión": ["Capacidad para 180 pasajeros","Cabina presurizada","Entretenimiento a bordo","WiFi disponible","Comida incluida","Asientos reclinables","Espacio para equipaje","Tripulación profesional"],
    "Lancha Rápida": ["Motor de alta potencia","Capacidad para 8 personas","Velocidad máxima 70 km/h","Asientos acolchados","Equipo de seguridad incluido","Guía turístico","Espacio para equipaje ligero","Ideal para paseos cortos"],
    "Moto de Agua": ["Capacidad para 2 personas","Motor potente","Velocidad máxima 80 km/h","Ideal para diversión acuática","Equipo de seguridad incluido","Guía disponible","Fácil manejo","Experiencia extrema"],
    "Barco": ["Capacidad para 100 personas","Restaurante a bordo","Cabinas privadas","Piscina","Entretenimiento nocturno","Guía turístico","Espacio para equipaje","Viajes largos"],
    "Minivan Familiar": ["Capacidad para 7 personas","Asientos reclinables","Aire acondicionado","Espacio para equipaje","WiFi disponible","Puertas automáticas","Pantallas de entretenimiento","Conductor profesional"],
    "Bus Turístico": ["Capacidad para 40 personas","Guía turístico incluido","Asientos cómodos","Aire acondicionado","Pantallas informativas","WiFi gratis","Espacio para equipaje","Paradas programadas"],
    "Moto Urbana": ["Capacidad para 2 personas","Económica","Velocidad máxima 100 km/h","Ideal para ciudad","Consumo bajo de gasolina","Casco incluido","Fácil estacionamiento","Conductor experimentado"],
    "Taxi": ["Capacidad para 4 personas","Servicio rápido","Aire acondicionado","Conductor certificado","Pago móvil disponible","WiFi opcional","Asientos cómodos","Disponible 24/7"]
  };

  if (metodo && transportes[metodo]) {
    titulo.textContent = `Transportes disponibles (${metodo})`;
    lista.innerHTML = transportes[metodo].map(t => `
      <div class="card">
        <img src="${t.img}" alt="${t.nombre}">
        <div class="info">
          <h3>${t.nombre}</h3>
          <p>Precio: ${t.precio}</p>
        </div>
      </div>
    `).join("");

    document.querySelectorAll(".card").forEach(card => {
      card.addEventListener("click", () => {
        const nombre = card.querySelector("h3").textContent;
        modalTitulo.textContent = nombre;
        modalCaracteristicas.innerHTML = "";

        if (caracteristicas[nombre]) {
          caracteristicas[nombre].forEach(c => {
            const li = document.createElement("li");
            li.textContent = c;
            modalCaracteristicas.appendChild(li);
          });
        }

        modal.classList.remove("oculto");
      });
    });
  } else {
    titulo.textContent = "No se seleccionó un método de transporte";
  }

  // --- CORRECCIÓN EN EL BOTÓN CONFIRMAR ---
  confirmarBtn.addEventListener("click", () => {
    const transporteSeleccionado = modalTitulo.textContent;
    
    // Guardamos con la clave "transporteElegido" para que choferes.js lo reconozca
    // Usamos el mismo nombre en todo el flujo
    localStorage.setItem("transporteElegido", transporteSeleccionado);
    localStorage.setItem("transporteConfirmado", transporteSeleccionado);
    
    // También guardamos el precio para el tique final
    const cards = document.querySelectorAll(".card");
    let precioSeleccionado = "";
    cards.forEach(c => {
        if(c.querySelector("h3").textContent === transporteSeleccionado) {
            precioSeleccionado = c.querySelector("p").textContent;
        }
    });
    localStorage.setItem("precioTransporte", precioSeleccionado);

    window.location.href = "choferes.html"; 
  });

  cerrar.addEventListener("click", () => modal.classList.add("oculto"));
  modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("oculto"); });
});

// Ejemplo de lo que debería hacer tu transporte.js cuando el usuario elige un vehículo
function confirmarVehiculo(nombreVehiculo) {
    localStorage.setItem("transporteConfirmado", nombreVehiculo);
    window.location.href = "pago.html";
};

//menu hamburguesa 

// Asegúrate de que este bloque esté en tu transporte.js
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menu-btn");
    const menuLinks = document.getElementById("menu-links");

    if (menuBtn && menuLinks) {
        menuBtn.addEventListener("click", (e) => {
            e.stopPropagation(); // Evita que el evento suba
            menuLinks.classList.toggle("show");
        });

        // Opcional: Cerrar el menú si se hace clic fuera de él
        document.addEventListener("click", () => {
            menuLinks.classList.remove("show");
        });
    }
});