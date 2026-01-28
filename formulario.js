// Selección de elementos
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const formRegistro = document.getElementById("formRegistro");
const formLogin = document.getElementById("formLogin");

// 1. LÓGICA DE REGISTRO
if (formRegistro) {
    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombres = document.getElementById("nombres").value;
        const apellidos = document.getElementById("apellidos").value;
        const contacto = document.getElementById("contacto").value;
        const password = document.getElementById("password").value;
        const password2 = document.getElementById("password2").value;

        if (password !== password2) {
            document.getElementById("errorRegistro").textContent = "❌ Las contraseñas no coinciden";
            return;
        }

        // Guardamos en LocalStorage como nuestra "BD"
        const usuario = { nombres, apellidos, contacto, password };
        localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));

        alert("¡Registro exitoso! Ahora inicia sesión.");
        
        // Intercambio visual de formularios
        registerForm.style.display = "none";
        loginForm.style.display = "block";
    });
}

// 2. LÓGICA DE LOGIN
if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();

        const loginContacto = document.getElementById("loginContacto").value;
        const loginPassword = document.getElementById("loginPassword").value;

        // Recuperar datos de la "BD"
        const dbUser = JSON.parse(localStorage.getItem("usuarioRegistrado"));

        if (dbUser && loginContacto === dbUser.contacto && loginPassword === dbUser.password) {
            // CREAR SESIÓN ACTIVA
            localStorage.setItem("sesionActiva", "true");
            
            // Guardamos el nombre completo para usarlo después en el tique
            const nombreCompleto = `${dbUser.nombres} ${dbUser.apellidos}`;
            localStorage.setItem("nombreCompleto", nombreCompleto);
            
            // CORRECCIÓN AQUÍ: Mostrar nombres y apellidos en el alert
            alert(`¡Bienvenido ${nombreCompleto}!`);
            
            window.location.href = "reserva.html"; 
        } else {
            document.getElementById("errorLogin").textContent = "❌ Datos incorrectos o usuario no registrado";
        }
    });
}

// 3. VER CONTRASEÑA
function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

// 4. FUNCIÓN CERRAR SESIÓN (Importante para que funcione el clic)
function cerrarSesion() {
    localStorage.removeItem("sesionActiva");
    localStorage.removeItem("nombreCompleto");
    localStorage.removeItem("userData"); // Limpieza extra
    window.location.href = "index.html";
}


