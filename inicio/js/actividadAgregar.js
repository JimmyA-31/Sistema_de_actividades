export function createActivityElement(title, description, date, time) {
  const activity = document.createElement("div");
  activity.className = "activity-item bg-white rounded-lg p-4 border border-gray-200";

  activity.innerHTML = `
    <div class="flex items-center justify-between">
      <div>
        <h3 class="font-heading text-lg font-semibold text-gray-900">${title}</h3>
        <p class="text-sm text-gray-600">${description}</p>
        <span class="text-xs text-gray-500">📅 Fecha: ${date}</span><br>
        <span class="text-xs text-gray-500">🕒 ${time}</span>
      </div>
      <div class="flex space-x-2">
        <button class="edit-btn px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-md">Editar</button>
        <button class="delete-btn px-3 py-1 text-sm bg-red-100 text-red-700 hover:bg-red-200 rounded-md">Eliminar</button>
      </div>
    </div>
  `;
  return activity;
}