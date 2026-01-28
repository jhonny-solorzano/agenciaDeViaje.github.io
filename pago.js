document.addEventListener("DOMContentLoaded", () => {
    const resumen = document.getElementById("transporteConfirmado");
    const detallePago = document.getElementById("detallePago");
    const subirComprobante = document.getElementById("subirComprobante");
    const inputComprobante = document.getElementById("inputComprobante");

    let metodoSeleccionado = ""; 

    // Mostrar el transporte elegido
    const transporteFinal = localStorage.getItem("transporteConfirmado");
    if (transporteFinal && resumen) {
        resumen.textContent = `Has confirmado el transporte: ${transporteFinal}`;
    }

    document.querySelectorAll(".opcion-pago").forEach(btn => {
        btn.addEventListener("click", () => {
            const metodo = btn.dataset.metodo;
            metodoSeleccionado = btn.innerText; 
            
            // Limpiamos y mostramos el contenedor de comprobante
            if(detallePago) detallePago.innerHTML = "";
            if(subirComprobante) subirComprobante.classList.remove("oculto");

            // --- RESTAURANDO LOS DATOS DE CADA BOTÓN ---
            if (metodo === "pagoMovil") {
                detallePago.innerHTML = `
                    <p><strong>Datos para Pago Móvil:</strong></p>
                    <p>Documento: V-12.345.678</p>
                    <p>Banco: 0102 - BANCO DE VENEZUELA</p>
                    <p>Teléfono: 0412 1234 567</p>
                    <img src="img/qrcode_chrome.png" alt="QR Pago Móvil" style="width:150px; margin-top:10px;">
                `;
            } else if (metodo === "tarjeta") {
                detallePago.innerHTML = `
                    <p><strong>Transferencia Bancaria / Tarjeta:</strong></p>
                    <p>Número de Cuenta: 0102 1122 3311 1234 5678</p>
                    <p>Titular: TravelGo C.A.</p>
                    <p>Envía el comprobante de la transacción abajo.</p>
                `;
            } else if (metodo === "efectivo") {
                detallePago.innerHTML = `
                    <p><strong>Pago en Recepción:</strong></p>
                    <p>Ubicación: Agencia TravelGo – Plaza Bolívar.</p>
                    <p>🕒 Atención: 24/7</p>
                    <p>Haz clic en confirmar para generar tu tique y pagar al llegar.</p>
                `;
                // Ocultamos subir archivo para efectivo
                subirComprobante.classList.add("oculto");
                
                setTimeout(() => {
                    if(confirm("¿Deseas finalizar tu reserva y generar el tique para pagar en oficina?")) {
                        procesarPago();
                    }
                }, 500);
            }
        });
    });

    // Evento para cuando suben el archivo
    if(inputComprobante) {
        inputComprobante.addEventListener("change", () => {
            if (inputComprobante.files.length > 0) {
                alert("✅ Comprobante recibido. Procesando tu tiquete...");
                procesarPago();
            }
        });
    }

    function procesarPago() {
        let viajeData = JSON.parse(localStorage.getItem("tiqueData"));
        const transporteReal = localStorage.getItem("transporteConfirmado");

        if (!viajeData) {
            alert("Error: No se encontró información del viaje.");
            window.location.href = "reserva.html";
            return;
        }

        // Guardamos todo en el objeto final
        viajeData.transporte = transporteReal || "No seleccionado";
        viajeData.codigo = "TRV-" + Math.floor(100000 + Math.random() * 900000);
        viajeData.metodoPago = metodoSeleccionado;

        localStorage.setItem("tiqueData", JSON.stringify(viajeData));
        window.location.href = "tiques_generado.html";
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