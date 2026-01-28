document.addEventListener("DOMContentLoaded", () => {
    // --- 1. GENERAR LAS 32 OPCIONES DE PASAJEROS ---
    const selectPasajeros = document.getElementById("pasajeros");
    if (selectPasajeros) {
        selectPasajeros.innerHTML = ""; 
        for (let i = 1; i <= 32; i++) {
            let opcion = document.createElement("option");
            opcion.value = i;
            opcion.textContent = i === 1 ? "1 Persona" : `${i} Personas`;
            selectPasajeros.appendChild(opcion);
        }
    }

    // --- 2. LÓGICA DE UBICACIÓN ACTUAL ---
    const btnUbicacion = document.getElementById("btn-ubicacion");
    const inputOrigen = document.getElementById("origen");

    if (btnUbicacion) {
        btnUbicacion.addEventListener("click", () => {
            if (navigator.geolocation) {
                btnUbicacion.textContent = "📍 Localizando...";
                navigator.geolocation.getCurrentPosition(
                    (posicion) => {
                        const lat = posicion.coords.latitude;
                        const lon = posicion.coords.longitude;
                        inputOrigen.value = `Mi ubicación (${lat.toFixed(4)}, ${lon.toFixed(4)})`;
                        btnUbicacion.textContent = "📍 Ubicación obtenida";
                    },
                    (error) => {
                        alert("No pudimos obtener tu ubicación.");
                        btnUbicacion.textContent = "📍 Usar mi ubicación actual";
                    }
                );
            }
        });
    }

    // --- 3. BOTÓN SOLICITAR VIAJE ---
    const btnIniciar = document.getElementById("btnIniciar");

    if (btnIniciar) { // Añadimos esta validación
        btnIniciar.addEventListener("click", () => {
            const metodoInput = document.querySelector('input[name="metodo"]:checked');
            const destino = document.getElementById("destino").value;
            const origen = document.getElementById("origen").value;
            const fechaIda = document.getElementById("fechaIda").value;
            const pasajeros = document.getElementById("pasajeros").value;

            // 1. Validaciones
            if (!origen || !destino || !fechaIda || !metodoInput) {
                alert("Por favor, completa todos los campos (Origen, Destino, Fecha y Método).");
                return;
            }

            // 2. Recuperar usuario
            const dbUser = JSON.parse(localStorage.getItem("usuarioRegistrado")) || {};

            // 3. Crear objeto
            const tiqueData = {
                nombres: dbUser.nombres || "Usuario",
                apellidos: dbUser.apellidos || "Invitado",
                origen: origen,
                destino: destino,
                fechaIda: fechaIda,
                pasajeros: pasajeros,
                metodo: metodoInput.value
            };

            // 4. Guardar
            localStorage.setItem("tiqueData", JSON.stringify(tiqueData));
            localStorage.setItem("metodoTransporte", metodoInput.value);

            // 5. Redirigir
            console.log("Datos guardados, redirigiendo...");
            // Añade esto en reserva.js justo antes de window.location.href
            localStorage.removeItem("transporteConfirmado");
            localStorage.removeItem("transporteElegido");
            window.location.href = "transporte.html";
        });
    } // Cierre del if(btnIniciar)
}); // ESTA LÍNEA ES LA QUE FALTABA PARA CERRAR TODO

//menu hamburguesa 

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");

  menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("show");
  });
});