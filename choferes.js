const todosLosChoferes = [
    // --- AEREO: AVIONETA ---
    { categoria: "Avioneta", nombre: "Cap. Ricardo Riva", copiloto: "Carlos Paz", foto: "img/p1.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "PPL-A Comercial", identificacion: "V-10.455.221", placa: "YV-102T", valoracion: "5.0" },
    { categoria: "Avioneta", nombre: "Cap. Manuel Sosa", copiloto: "Luis Toro", foto: "img/p2.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "PPL-B Privado", identificacion: "V-11.222.333", placa: "YV-205X", valoracion: "4.8" },
    { categoria: "Avioneta", nombre: "Cap. Julia Sanz", copiloto: "Andy Vera", foto: "img/p3.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "PPL-Instructor", identificacion: "V-12.555.666", placa: "YV-309Z", valoracion: "4.9" },

    // --- AEREO: AVION ---
    { categoria: "Avión", nombre: "Cap. Roberta Blanco", copiloto: "Anais Peña", foto: "img/p4.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "TLA Internacional", identificacion: "V-9.887.332", placa: "YV-550A", valoracion: "4.9" },
    { categoria: "Avión", nombre: "Cap. Carlos Ruiz", copiloto: "Elena Gil", foto: "img/p5.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "TLA-Comercial", identificacion: "V-8.111.000", placa: "YV-600B", valoracion: "5.0" },
    { categoria: "Avión", nombre: "Cap. Mario Ramirez", copiloto: "Carmen Bello", foto: "img/p6.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "TLA-Elite Air", identificacion: "V-7.444.111", placa: "YV-777C", valoracion: "4.7" },

    // --- TERRESTRE: LIMUSINA EJECUTIVA ---
    { categoria: "Limusina Ejecutiva", nombre: "Arturo Villalba", copiloto: "Sin copiloto", foto: "img/l1.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Protocolo VIP", identificacion: "V-12.990.110", placa: "AD112JK", valoracion: "5.0" },
    { categoria: "Limusina Ejecutiva", nombre: "Oscar León", copiloto: "Sin copiloto", foto: "img/l2.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Seguridad Avanzada", identificacion: "V-10.123.456", placa: "BC223KL", valoracion: "4.9" },
    { categoria: "Limusina Ejecutiva", nombre: "Raúl Méndez", copiloto: "Scarlet (Protocolo)", foto: "img/l3.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Relaciones Públicas", identificacion: "V-11.654.321", placa: "CF334MN", valoracion: "4.8" },

    // --- TERRESTRE: MINIVAN FAMILIAR ---
    { categoria: "Minivan Familiar", nombre: "Héctor Lugo", copiloto: "No aplica", foto: "img/m1.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Licencia de 4ta", identificacion: "V-14.223.556", placa: "XF-554RT", valoracion: "4.8" },
    { categoria: "Minivan Familiar", nombre: "Rosa Díaz", copiloto: "No aplica", foto: "img/m2.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Guía Turístico", identificacion: "V-13.888.777", placa: "ZG-112PQ", valoracion: "5.0" },
    { categoria: "Minivan Familiar", nombre: "Miguel Ángel", copiloto: "No aplica", foto: "img/m3.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Manejo Defensivo", identificacion: "V-12.444.999", placa: "WH-998TR", valoracion: "4.7" },

    // --- TERRESTRE: BUS TURÍSTICO ---
    { categoria: "Bus Turístico", nombre: "Fernanda Sosa", copiloto: "María Delgado", foto: "img/b1.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Licencia de 5ta", identificacion: "V-8.441.229", placa: "60A-12BC", valoracion: "4.7" },
    { categoria: "Bus Turístico", nombre: "Gustavo Ley", copiloto: "Karla Ríos", foto: "img/b2.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Transporte Masivo", identificacion: "V-7.221.332", placa: "55B-99XY", valoracion: "4.9" },
    { categoria: "Bus Turístico", nombre: "Nelson Paz", copiloto: "Sofía Gil", foto: "img/b3.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Rutas Nacionales", identificacion: "V-6.554.110", placa: "40C-33ZZ", valoracion: "4.5" },

    // --- TERRESTRE: MOTO URBANA ---
    { categoria: "Moto Urbana", nombre: "Javier Moto", copiloto: "No aplica", foto: "img/mo1.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Licencia de 2da", identificacion: "V-25.118.447", placa: "AB9H22M", valoracion: "4.9" },
    { categoria: "Moto Urbana", nombre: "Daniel Veloz", copiloto: "No aplica", foto: "img/mo2.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Mensajería Express", identificacion: "V-26.332.112", placa: "KJ8L11P", valoracion: "4.8" },
    { categoria: "Moto Urbana", nombre: "Andrés Pirueta", copiloto: "No aplica", foto: "img/mo3.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Experto en piruetas", identificacion: "V-27.441.001", placa: "MN5T88Q", valoracion: "4.6" },

    // --- TERRESTRE: TAXI ---
    { categoria: "Taxi", nombre: "Pedro Castillo", copiloto: "No aplica", foto: "img/t1.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Línea Certificada", identificacion: "V-16.778.001", placa: "01A-44BB", valoracion: "4.6" },
    { categoria: "Taxi", nombre: "Juan Pérez", copiloto: "No aplica", foto: "img/t2.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Conductor VIP", identificacion: "V-15.000.111", placa: "02B-55CC", valoracion: "4.9" },
    { categoria: "Taxi", nombre: "José Ramos", copiloto: "No aplica", foto: "img/t3.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Línea Urbana", identificacion: "V-14.999.222", placa: "03C-66DD", valoracion: "4.5" },

    // --- ACUATICO: MOTO DE AGUA ---
    { categoria: "Moto de Agua", nombre: "Dany Hernandez", copiloto: "No aplica", foto: "img/ma1.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Instructor Acuático", identificacion: "V-20.334.112", placa: "MAT-552", valoracion: "5.0" },
    { categoria: "Moto de Agua", nombre: "Kiko Surf", copiloto: "No aplica", foto: "img/ma2.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Socorrista Marítimo", identificacion: "V-21.445.667", placa: "MAT-990", valoracion: "4.8" },
    { categoria: "Moto de Agua", nombre: "Leo Martinez", copiloto: "No aplica", foto: "img/ma3.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Guía de Costa", identificacion: "V-22.111.000", placa: "MAT-112", valoracion: "4.9" },

    // --- ACUATICO: LANCHA RÁPIDA ---
    { categoria: "Lancha Rápida", nombre: "Cap. Jorge Buendía", copiloto: "Samuel (Marinero)", foto: "img/la1.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Patrón de Segunda", identificacion: "V-13.445.667", placa: "AGSP-229", valoracion: "4.8" },
    { categoria: "Lancha Rápida", nombre: "Cap. Ana Costa", copiloto: "Raúl (Marinero)", foto: "img/la2.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Navegación Costera", identificacion: "V-14.556.778", placa: "AGSP-330", valoracion: "5.0" },
    { categoria: "Lancha Rápida", nombre: "Cap. Pablo Río", copiloto: "Inés (Marinero)", foto: "img/la3.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Patrón Deportivo", identificacion: "V-15.667.889", placa: "AGSP-441", valoracion: "4.7" },

    // --- ACUATICO: BARCO ---
    { categoria: "Barco", nombre: "Cap. Manuel Velez", copiloto: "Elena Riva", foto: "img/ba1.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Capitán de Altura", identificacion: "V-7.112.334", placa: "ARV-001", valoracion: "5.0" },
    { categoria: "Barco", nombre: "Cap. Tomas Mar", copiloto: "Samuel Hernandez", foto: "img/ba2.jpg", estrellas: "⭐⭐⭐⭐", certificacion: "Navegación Transoceánica", identificacion: "V-6.222.111", placa: "ARV-002", valoracion: "4.7" },
    { categoria: "Barco", nombre: "Cap. Silvia Perez", copiloto: "Roberto Ola", foto: "img/ba3.jpg", estrellas: "⭐⭐⭐⭐⭐", certificacion: "Capitán de Yate", identificacion: "V-5.333.000", placa: "ARV-003", valoracion: "4.9" }
];

// LÓGICA DE CARGA DINÁMICA
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById('contenedor-choferes');
    const transporteElegido = localStorage.getItem("transporteElegido");
    
    // Filtramos ignorando mayúsculas y espacios
    const filtrados = todosLosChoferes.filter(c => 
        c.categoria.trim().toLowerCase() === (transporteElegido || "").trim().toLowerCase()
    );

    if(filtrados.length === 0) {
        contenedor.innerHTML = `<h3 style="grid-column: 1/-1; text-align:center;">No hay conductores disponibles para "${transporteElegido}".</h3>`;
        return;
    }

    filtrados.forEach(chofer => {
        const card = document.createElement('div');
        card.className = 'card-chofer';
        card.innerHTML = `
            <img src="${chofer.foto}" alt="${chofer.nombre}">
            <div class="info-card">
                <h3>${chofer.nombre}</h3>
                <p class="estrellas">${chofer.estrellas}</p>
                <small>Especialista en ${chofer.categoria}</small>
            </div>
        `;
        card.onclick = () => abrirModal(chofer);
        contenedor.appendChild(card);
    });
});

function abrirModal(chofer) {
    const modal = document.getElementById('modal-chofer');
    const detalles = document.getElementById('detalles-modal');
    
    detalles.innerHTML = `
        <img src="${chofer.foto}" style="width:120px; height:120px; border-radius:50%; object-fit:cover; display:block; margin:auto; border: 3px solid #0077b6;">
        <h2 style="text-align:center; color:#0077b6;">${chofer.nombre}</h2>
        <p><strong>Copiloto:</strong> ${chofer.copiloto}</p>
        <hr>
        <p><strong>Certificación:</strong> ${chofer.certificacion}</p>
        <p><strong>Identificación:</strong> ${chofer.identificacion}</p>
        <p><strong>Placa / Registro:</strong> ${chofer.placa}</p>
        <p><strong>Valoración:</strong> ${chofer.valoracion} / 5.0</p>
        <button class="btn-confirmar" onclick="confirmarTodo('${chofer.nombre}', '${chofer.placa}')">Confirmar este Chofer</button>
    `;
    modal.style.display = "block";
}

function confirmarTodo(nombre, placa) {
    // 1. Guardamos datos sueltos por si acaso
    localStorage.setItem("choferFinal", nombre);
    localStorage.setItem("placaFinal", placa);

    // 2. IMPORTANTE: Meter el chofer dentro del objeto tiqueData
    let viajeData = JSON.parse(localStorage.getItem("tiqueData")) || {};
    viajeData.chofer = nombre;
    viajeData.placa = placa;
    localStorage.setItem("tiqueData", JSON.stringify(viajeData));

    alert(`¡Excelente! Has confirmado a ${nombre}.`);
    window.location.href = "pago.html";
};

//menu hamburguesa 

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");

  menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("show");
  });
});
