document.addEventListener("DOMContentLoaded", () => {
    // 1. Menú hamburguesa
    const menuBtn = document.getElementById("menu-btn");
    const menuLinks = document.getElementById("menu-links");
    if (menuBtn && menuLinks) {
        menuBtn.addEventListener("click", () => menuLinks.classList.toggle("show"));
    }

    // 2. Llenar Select de Noches (1 a 31)
    const selectNoches = document.getElementById("noches");
    for (let i = 1; i <= 31; i++) {
        let opt = document.createElement("option");
        opt.value = i;
        opt.textContent = i === 1 ? "1 Noche" : `${i} Noches`;
        selectNoches.appendChild(opt);
    }

    // 3. Llenar Select de Huéspedes (1 a 10)
    const selectHuespedes = document.getElementById("huespedes");
    for (let i = 1; i <= 10; i++) {
        let opt = document.createElement("option");
        opt.value = i;
        opt.textContent = i === 1 ? "1 Persona" : `${i} Personas`;
        selectHuespedes.appendChild(opt);
    }

    // 4. Lógica del Formulario
    const form = document.getElementById("formReserva");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Validaciones Manuales de Seguridad
        const documento = document.getElementById("documento").value.trim();
        const telefono = document.getElementById("telefono").value.trim();

        // Validar que el teléfono solo tenga números
        if (isNaN(telefono.replace(/\+/g, ""))) {
            alert("⚠️ El teléfono solo debe contener números.");
            return;
        }

        const reserva = {
            nombre: document.getElementById("nombre").value.trim(),
            documento: documento,
            telefono: telefono,
            fechaLlegada: document.getElementById("fechaLlegada").value,
            fechaSalida: document.getElementById("fechaSalida").value,
            noches: document.getElementById("noches").value,
            huespedes: document.getElementById("huespedes").value,
        };

        // Guardar y Redirigir
        localStorage.setItem("reservaUsuario", JSON.stringify(reserva));
        alert("✅ Datos validados correctamente. Selecciona tu hotel.");
        window.location.href = "destino.html";
    });
});