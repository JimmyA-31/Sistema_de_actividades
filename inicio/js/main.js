import { initCalendar } from "./calendario.js";
import { renderActivityList } from "./render.js";
import { initEditButtons } from "./actividadEditar.js";
import { initDeleteButtons } from "./actividadBorrar.js";

const API_URL = "http://localhost:3000/actividades";

document.addEventListener("DOMContentLoaded", async () => {
  // Inicializar calendario 
  const { renderCalendar } = initCalendar(
    "start-date",
    ".current-month",
    ".calendar-days",
    ".prev-month",
    ".next-month"
  );

  // Función para cargar actividades
  async function cargarActividades(page = 1) {
  try {
    const res = await fetch(`${API_URL}?page=${page}`);
     if (!res.ok) throw new Error("Error al obtener actividades");

    const raw = await res.json();

    
    const data = Array.isArray(raw) ? raw : raw?.data || [];

    data.forEach(act => {
      act.fecha = new Date(act.fecha).toISOString().split("T")[0];
    });

    renderActivityList(data, renderCalendar);
    initEditButtons(cargarActividades);
    initDeleteButtons(".delete-btn", cargarActividades);
    renderCalendar(data);
  } catch (err) {
    console.error("Error cargando actividades:", err);
    renderActivityList([]);
    renderCalendar([]);
  }
}

  let currentPage = 1;

document.getElementById("next-page").addEventListener("click", () => {
  currentPage++;
  cargarActividades(currentPage);
});

document.getElementById("prev-page").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    cargarActividades(currentPage);
  }
});

  window.cargarActividades = cargarActividades;

  // Cargar actividades
  await cargarActividades();

  // Abrir modal de agregar 
  document.getElementById("add-activity-btn").addEventListener("click", () => {
    document.getElementById("add-title").value = "";
    document.getElementById("add-desc").value = "";
    document.getElementById("add-date").value = "";
    document.getElementById("add-hour").value = "";

    const modal = document.getElementById("add-modal");
    const modalContent = document.getElementById("add-modal-content");

    modal.classList.remove("hidden");
    requestAnimationFrame(() => {
      modalContent.classList.remove("scale-95", "opacity-0");
      modalContent.classList.add("scale-100", "opacity-100");
    });
  });

  // Guardar nueva actividad
  document.getElementById("save-add").addEventListener("click", async () => {
    const title = document.getElementById("add-title").value.trim();
    const desc = document.getElementById("add-desc").value.trim();
    const date = document.getElementById("add-date").value.trim();
    const hour = document.getElementById("add-hour").value.trim();

    if (!title || !desc || !date || !hour) {
      alert("Todos los campos son obligatorios");
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: title,
          descripcion: desc,
          fecha: date,
          hora: hour,
          id_usuario: 1 
        }),
      });

      if (!res.ok) throw new Error("Error en la API");

    // Aquí recibes la nueva actividad creada

    await cargarActividades();

    // Cerrar modal con animación
      const modal = document.getElementById("add-modal");
      const modalContent = document.getElementById("add-modal-content");
      modalContent.classList.remove("scale-100", "opacity-100");
      modalContent.classList.add("scale-95", "opacity-0");
      setTimeout(() => {
        modal.classList.add("hidden");
      }, 300);
    } catch (err) {
      console.error("Error guardando actividad:", err);
    }
  });

  // Cancelar modal 
  document.getElementById("cancel-add").addEventListener("click", () => {
    const modal = document.getElementById("add-modal");
    const modalContent = document.getElementById("add-modal-content");
    modalContent.classList.remove("scale-100", "opacity-100");
    modalContent.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      modal.classList.add("hidden");
    }, 300);
  });

  // Mi Cuenta 
  document.getElementById("mi-cuenta-btn").addEventListener("click", () => {
    const user = JSON.parse(localStorage.getItem("activeUser"));
    if (!user) {
      alert("No hay usuario activo.");
      return;
    }

    // Usar las propiedades reales del objeto guardado en localStorage
    document.getElementById("user-nombre").textContent = user.nombre;
    document.getElementById("user-correo").textContent = user.email;
    document.getElementById("user-rol").textContent = user.rol || "Usuario registrado";

    const modal = document.getElementById("modal-cuenta");
    const content = document.getElementById("modal-cuenta-content");
    modal.classList.remove("hidden");
    requestAnimationFrame(() => {
      content.classList.remove("scale-95", "opacity-0");
      content.classList.add("scale-100", "opacity-100");
    });
  });

  document.getElementById("cerrar-cuenta").addEventListener("click", () => {
    const modal = document.getElementById("modal-cuenta");
    const content = document.getElementById("modal-cuenta-content");
    content.classList.remove("scale-100", "opacity-100");
    content.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      modal.classList.add("hidden");
    }, 300);
  });

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("activeUser");
      window.location.href = "../Login/login.html";
    });
  }
});