let actividades = [];

export function initCalendar(
  startDateInputId,
  currentMonthSelector,
  calendarDaysSelector,
  prevBtnSelector,
  nextBtnSelector
) {
  const startDateInput = document.getElementById(startDateInputId);
  const currentMonthElement = document.querySelector(currentMonthSelector);
  const calendarDays = document.querySelector(calendarDaysSelector);
  const prevMonthBtn = document.querySelector(prevBtnSelector);
  const nextMonthBtn = document.querySelector(nextBtnSelector);

  let currentDate = new Date();
  const months = [
    "Enero","Febrero","Marzo","Abril","Mayo","Junio",
    "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
  ];

  // --- Renderizar calendario ---
  function renderCalendar(data) {
    actividades = data; // actividades que vienen de main

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    currentMonthElement.textContent = `${months[month]} ${year}`;
    calendarDays.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.className = "text-center py-2";
      calendarDays.appendChild(emptyCell);
    }

    for (let day = 1; day <= lastDate; day++) {
      const dayCell = document.createElement("div");
      dayCell.className = "text-center py-2 cursor-pointer hover:bg-blue-100 rounded";
      dayCell.textContent = day;

      const fechaActual = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const actividadesDia = actividades.filter(act => act.fecha === fechaActual);

      if (actividadesDia.length > 0) {
        dayCell.classList.add("bg-green-300", "rounded-full");
        dayCell.title = actividadesDia.map(a => a.titulo).join(", ");
      }

      dayCell.addEventListener("click", () => {
        if (startDateInput) startDateInput.value = fechaActual;

        document.getElementById("modal-fecha").textContent = `Actividades del ${fechaActual}`;
        document.getElementById("modal-lista").innerHTML = actividadesDia.length
          ? actividadesDia.map(a => `<p><b>${a.titulo}</b>: ${a.descripcion}</p>`).join("")
          : "<p>Sin actividades</p>";

        document.getElementById("modal-actividades").classList.remove("hidden");

        document.querySelectorAll(`${calendarDaysSelector} div`).forEach(cell => {
          cell.classList.remove("bg-blue-500", "text-white");
        });
        dayCell.classList.add("bg-blue-500", "text-white");
      });

      calendarDays.appendChild(dayCell);
    }

    document.getElementById("cerrar-modal").addEventListener("click", () => {
      document.getElementById("modal-actividades").classList.add("hidden");
    });
  }

  
  if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar(actividades);
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar(actividades);
    });
  }

  return { renderCalendar };
}