 let proximoId = 1; 
 const tareas = [];

 const nuevaTareaInput = document.getElementById('nuevaTarea');
 const agregarTareaBtn = document.getElementById('agregarTarea');
 const listaTareas = document.getElementById('lista-tareas');
 const totalTareasSpan = document.getElementById('total-tareas');
 const tareasRealizadasSpan = document.getElementById('tareas-realizadas');

 const renderizarTareas = () => {
     listaTareas.innerHTML = '';
     
     tareas.forEach(tarea => {
         const li = document.createElement('li');
         li.className = `tarea-item ${tarea.completada ? 'tarea-completa' : ''}`;
         
         li.innerHTML = `
             <div class="tarea-id">${tarea.id}</div>
             <div class="tarea-descripcion">${tarea.descripcion}</div>
             <div class="tarea-checkbox-container">
                 <input type="checkbox" class="tarea-checkbox" ${tarea.completada ? 'checked' : ''} onclick="toggleCompletada(${tarea.id})">
             </div>
             <div class="tarea-eliminar-container">
                 <button class="tarea-eliminar-btn" onclick="eliminarTarea(${tarea.id})">x</button>
             </div>
         `;
         listaTareas.appendChild(li);
     });

     const tareasCompletadas = tareas.filter(tarea => tarea.completada).length;
     totalTareasSpan.textContent = tareas.length;
     tareasRealizadasSpan.textContent = tareasCompletadas;
 };

 agregarTareaBtn.addEventListener('click', () => {
    const descripcion = nuevaTareaInput.value.trim();
    if (descripcion) {
        const nuevaTarea = {
            id: proximoId,
            descripcion: descripcion,
            completada: false
        };
        
        tareas.push(nuevaTarea);
        
        proximoId++;
        
        nuevaTareaInput.value = ''; 
        renderizarTareas(); 
    }
});

const eliminarTarea = (id) => {
    const index = tareas.findIndex(tarea => tarea.id === id);
    if (index !== -1) {
        tareas.splice(index, 1);
        renderizarTareas();
    }
};

 const toggleCompletada = (id) => {
     const tarea = tareas.find(t => t.id === id);
     if (tarea) {
         tarea.completada = !tarea.completada;
         renderizarTareas(); // Volver a dibujar la lista
     }
 };

 renderizarTareas();