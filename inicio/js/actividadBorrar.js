

export function initDeleteButtons(selector = ".delete-btn", refreshFn) {
  const deleteButtons = document.querySelectorAll(selector);

  deleteButtons.forEach(button => {

    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
    button = newButton; 

    button.addEventListener("click", async () => {
      const id = button.dataset.id;
      if (!id) {
        alert("Error: ID de actividad no encontrado");
        return;
      }

      if (!confirm("¿Estás seguro de que quieres eliminar esta actividad?")) return;

      try {
        button.disabled = true;
        const res = await fetch(`http://localhost:3000/actividades/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("La API respondió con un error");

        // Refresca LISTA Y CALENDARIO
        if (typeof refreshFn === "function") await refreshFn();
        
      } catch (err) {
        console.error("Error al eliminar actividad:", err);
        alert("No se pudo eliminar la actividad. Intenta nuevamente.");
      } finally {
        button.disabled = false;
      }
    });
  });
}