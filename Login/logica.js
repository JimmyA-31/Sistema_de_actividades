document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.querySelector(".register-form");
  const loginForm = document.querySelector(".login-form");
  const registerToggleBtn = document.querySelector(".register-toggle-btn");
  const loginToggleBtn = document.querySelector(".login-toggle-btn");

  // Alternar entre los formularios de registro e inicio de sesión
  if (loginToggleBtn) {
    loginToggleBtn.addEventListener("click", function () {
      registerForm.classList.add("hidden");
      loginForm.classList.remove("hidden");
    });
  }

  if (registerToggleBtn) {
    registerToggleBtn.addEventListener("click", function () {
      loginForm.classList.add("hidden");
      registerForm.classList.remove("hidden");
    });
  }


  // Registrar por validacion
  if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const fullName = document.querySelector(".register-fullname-input").value;
      const email = document.querySelector(".register-email-input").value;
      const username = document.querySelector(".register-username-input").value;
      const password = document.querySelector(".register-password-input").value;
      const confirmPassword = document.querySelector(".register-confirm-password-input").value;

      // Validation
      if (
        !fullName ||
        !email ||
        !username ||
        !password ||
        !confirmPassword
      ) {
        alert("Por favor, completa todos los campos.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden.");
        return;
      }

      if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        return;
      }

      try {

        const res = await fetch("http://localhost:3000/usuarios", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: username,
            email: email,
            contraseña: password,
            rol: "usuario" // rol por defecto :p
          })
        });

        const data = await res.json();
        if (res.ok) {
          alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
          window.location.href = "../Login/login.html";
        } else {
          alert("Error en el registro: " + data.error);
        }
      } catch (error) {
        console.error("Error al registrar:", error);
        alert("No se pudo conectar con el servidor.");
      }
    });
  }

  // === LOGIN ===
if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const username = document.querySelector(".login-username-input").value;
        const password = document.querySelector(".login-password-input").value;

        if (!username || !password) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/usuarios/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre: username, contraseña: password })
            });

            const usuario = await res.json();

            if (res.ok && usuario.id_usuario) {
                alert("¡Inicio de sesión exitoso!");
                localStorage.setItem("activeUser", JSON.stringify(usuario));
                window.location.href = "../inicio/inicio.html";
            } else {
                alert("Nombre de usuario o contraseña incorrectos.");
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            alert("Error de conexión con el servidor.");
        }
    });
}
});