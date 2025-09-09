import { renderActivityList } from "./render.js";

let currentId = null;

export function initEditButtons(refreshFn ,selector = ".edit-btn") {
  const editButtons = document.querySelectorAll(selector);
  const modal = document.getElementById("edit-modal");
  const titleInput = document.getElementById("edit-title");
  const descInput = document.getElementById("edit-desc");
  const dateInput = document.getElementById("edit-date");
  const hourInput = document.getElementById("edit-hour");
  const saveBtn = document.getElementById("save-edit");
  const cancelBtn = document.getElementById("cancel-edit");
  const modalContent = document.getElementById("edit-modal-content");

  // Abrir modal al hacer clic en editar
  editButtons.forEach(button => {
    button.addEventListener("click", async () => {
      currentId = button.dataset.id;

      
      const res = await fetch(`http://localhost:3000/actividades/${currentId}`);
      const act = await res.json();

      
      titleInput.value = act.titulo;
      descInput.value = act.descripcion;
      dateInput.value = act.fecha.split("T")[0];
      hourInput.value = act.hora;

      modal.classList.remove("hidden");
      requestAnimationFrame(() => {
        modalContent.classList.remove("scale-95", "opacity-0");
        modalContent.classList.add("scale-100", "opacity-100");
      });
    });
  });

 
  saveBtn.addEventListener("click", async () => {
    const title = titleInput.value.trim();
    const desc = descInput.value.trim();
    const date = dateInput.value.trim();
    const hour = hourInput.value.trim();

    if (!title || !desc || !date || !hour) {
      alert("Todos los campos son obligatorios");
      return;
    }

     // Recuperar usuario logueado
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    const loggedUserId = activeUser?.id_usuario; 

    if (!loggedUserId) {
      alert("No se encontró el usuario logueado");
      return;
    }
  try{

    const res = await fetch(`http://localhost:3000/actividades/${currentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
    titulo: title,
    descripcion: desc,
    fecha: date,
    hora: hour,
    id_usuario: loggedUserId
      })
    });

  if (!res.ok) {
    alert("Error al actualizar la actividad");
    return;
  }


  if (refreshFn) await refreshFn();

  closeModal();

  } catch (err) {
    console.error("Error al actualizar actividad:", err);
  }
  });

  cancelBtn.addEventListener("click", closeModal);

  function closeModal() {
    modalContent.classList.remove("scale-100", "opacity-100");
    modalContent.classList.add("scale-95", "opacity-0");
    setTimeout(() => modal.classList.add("hidden"), 300);
    currentId = null;
  }
}