document.addEventListener("DOMContentLoaded", () => {
    // 1. REFERENCIAS A ELEMENTOS
    const btnPagar = document.getElementById("btnPagar");
    const metodosPago = document.getElementById("metodosPago");
    const detallePago = document.getElementById("detallePago");
    const subirComprobante = document.getElementById("subirComprobante");
    const inputComprobante = document.getElementById("inputComprobante");

    // 2. CARGAR DATOS DESDE LOCALSTORAGE
    const datosHuesped = JSON.parse(localStorage.getItem("reservaUsuario"));
    const datosHotel = JSON.parse(localStorage.getItem("hotelSeleccionado"));

    console.log("Datos del Huésped:", datosHuesped); // Para depuración
    console.log("Datos del Hotel:", datosHotel);   // Para depuración

    if (datosHuesped && datosHotel) {
        // Llenar datos del huésped
        document.getElementById("resNombre").textContent = datosHuesped.nombre || "No indicado";
        document.getElementById("resDocumento").textContent = datosHuesped.documento || "No indicado";
        document.getElementById("resTelefono").textContent = datosHuesped.telefono || "No indicado";
        document.getElementById("resLlegada").textContent = datosHuesped.fechaLlegada || "No indicado";
        document.getElementById("resSalida").textContent = datosHuesped.fechaSalida || "No indicado";
        document.getElementById("resNoches").textContent = datosHuesped.noches || 0;
        document.getElementById("resHuespedes").textContent = datosHuesped.huespedes || 0;
        
        // --- CORRECCIÓN DE NOMBRES AQUÍ ---
        // Usamos .titulo y .precioNoche porque así los guarda tu destino.js
        document.getElementById("resImgHotel").src = datosHotel.imagen || "";
        document.getElementById("resNombreHotel").textContent = datosHotel.titulo || "Hotel seleccionado";
        document.getElementById("resPrecioNoche").textContent = `Precio por noche: $${datosHotel.precioNoche || 0}`;
        
        // Cálculo del total
        const noches = Number(datosHuesped.noches) || 0;
        const precio = Number(datosHotel.precioNoche) || 0;
        const totalCalculado = noches * precio;
        document.getElementById("resTotal").textContent = totalCalculado;
    } else {
        console.error("No se encontraron datos en LocalStorage. Asegúrate de haber confirmado el hotel en destino.html");
    }

    // 3. LOGICA DEL BOTÓN PAGAR
    if (btnPagar) {
        btnPagar.addEventListener("click", () => {
            console.log("Botón pagar clickeado");
            btnPagar.classList.add("oculto");
            metodosPago.classList.remove("oculto");
        });
    }

    // 4. SELECCIÓN DE MÉTODO DE PAGO
    document.querySelectorAll(".opcion-pago").forEach(btn => {
        btn.addEventListener("click", () => {
            const metodo = btn.dataset.metodo;
            detallePago.innerHTML = "";
            subirComprobante.classList.remove("oculto");

            if (metodo === "pagoMovil") {
                detallePago.innerHTML = `<p><strong>Pago Móvil:</strong><br>Venezuela (0102) <br>12.345.678 <br>0412 1234 567</p>`;
            } else if (metodo === "tarjeta") {
                detallePago.innerHTML = `<p><strong>Transferencia:</strong><br>TravelGo C.A.<br>0102 1122 3344 5566</p>`;
            } else if (metodo === "efectivo") {
                detallePago.innerHTML = `<p>Paga en recepción al llegar.</p>`;
                subirComprobante.classList.add("oculto");
                setTimeout(() => { 
                    if(confirm("¿Confirmar reserva para pago en efectivo?")) mostrarExitoYFinalizar(); 
                }, 500);
            }
        });
    });

    // 5. EVENTO DE COMPROBANTE
    if (inputComprobante) {
        inputComprobante.addEventListener("change", () => {
            if (inputComprobante.files.length > 0) {
                mostrarExitoYFinalizar();
            }
        });
    }

    // 6. MOSTRAR ÉXITO Y PDF
    function mostrarExitoYFinalizar() {
        metodosPago.classList.add("oculto");
        const mensajeExito = document.createElement("div");
        mensajeExito.className = "pago-verificado";
        mensajeExito.innerHTML = `
            <div class="check-icon">✔</div>
            <h4>¡Reserva Confirmada!</h4>
            <p>Ya puedes descargar tu comprobante.</p>
            <button id="btnDescargarPDF" class="btn-pdf">📥 Descargar PDF</button>
        `;
        document.getElementById("infoReserva").appendChild(mensajeExito);

        const totalElemento = document.querySelector(".total");
        if (totalElemento) {
            totalElemento.style.color = "#28a745";
            totalElemento.innerHTML = `ESTATUS: PAGO VERIFICADO - $${document.getElementById("resTotal").textContent}`;
        }

        // Lógica para visualizar el PDF
document.getElementById("btnDescargarPDF").addEventListener("click", () => {
    if (typeof html2pdf === 'undefined') {
        alert("Librería PDF no cargada.");
        return;
    }
    
    const elemento = document.getElementById("infoReserva");
    const btn = document.getElementById("btnDescargarPDF");
    
    // Ocultamos el botón para que no salga en el PDF
    btn.style.display = "none";

    const opciones = {
        margin: 0.5,
        filename: `Reserva_TravelGo_${datosHuesped ? datosHuesped.nombre : 'Cliente'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // --- CAMBIO CLAVE AQUÍ: .output('bloburl') para abrir en lugar de .save() ---
    html2pdf().set(opciones).from(elemento).outputPdf('bloburl').then((pdfUrl) => {
        // Abrir el PDF en una nueva pestaña del navegador
        window.open(pdfUrl, '_blank');
        
        // Volvemos a mostrar el botón en la página actual
        btn.style.display = "block";
    });
});
    }
});

//menu hamburguesa 

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const menuLinks = document.getElementById("menu-links");

  menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("show");
  });
});