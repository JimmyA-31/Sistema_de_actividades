import { initEditButtons } from "./actividadEditar.js";
import { initDeleteButtons } from "./actividadBorrar.js";


export function renderActivityList(data, renderCalendar) {
  const container = document.getElementById("activities-container");
  container.innerHTML = "";

  
  if (!Array.isArray(data) || data.length === 0) {
    container.innerHTML = "<p>No hay actividades registradas.</p>";
    return;
  }

  data.forEach((act) => {
    const activityHTML = `
      <div class="activity-item bg-white rounded-lg p-4 border border-gray-200">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-heading text-lg font-semibold text-gray-900">${act.titulo}</h3>
            <p class="text-sm text-gray-600">${act.descripcion}</p>
            <span class="text-xs text-gray-500">📅 Fecha: ${act.fecha}</span><br>
            <span class="text-xs text-gray-500">🕒 ${act.hora}</span>
          </div>
          <div class="flex space-x-2">
            <button 
              class="edit-btn px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-md" 
              data-id="${act.id_actividad}">
              Editar
            </button>
            <button 
              class="delete-btn px-3 py-1 text-sm bg-red-100 text-red-700 hover:bg-red-200 rounded-md" 
              data-id="${act.id_actividad}">
              Eliminar
            </button>
          </div>
        </div>
      </div>`;
    container.insertAdjacentHTML("beforeend", activityHTML);
  });

  // Inicializar botones después de pintar
  initEditButtons(window.cargarActividades, ".edit-btn");
  initDeleteButtons(".delete-btn", window.cargarActividades); 

  if (typeof renderCalendar === "function") {
  renderCalendar(data);
}
}