const listaDeTareas = document.querySelector("#listadotareas");
const btnAgregar = document.querySelector("#agregartarea");
const nuevaTareaTexto = document.getElementById("nuevatarea");
const cuentaTareas = document.querySelector("#cuenta-tareas");
const btnBuscar = document.querySelector("#btnbuscar"); 
const cuentaCompletadas = document.querySelector("#cuenta-realizadas");


let tareas = [];
let id = 1 ; 


btnAgregar.addEventListener("click", () => {
    const texto = nuevaTareaTexto.value.trim();
    if (texto === "") return; 
    tareas.push({ id: id++, tarea: texto, completada: false});
    nuevaTareaTexto.value = "";
    renderList(tareas);
});

function renderList(lista) {
    let html = "";
    for (let tarea of lista) {
         let checked = "";
        if (tarea.completada === true) {
            checked = "checked";
        }
        html += 
        `<tr>
                <td>${tarea.id}</td>
                <td>${tarea.tarea}</td>
                <td><button onclick="borrar(${tarea.id})">❌</button></td>
                <td><input type="checkbox" onclick="cambiarCompletado(${tarea.id})" ${checked}></td>
            </tr>`;
    };

    listaDeTareas.innerHTML = html;
let totalTareas = tareas.length;
let totalCompletadas = 0 ; 
for (let tarea of tareas) {
    if (tarea.completada === true) {
        totalCompletadas++;
    }
} 
cuentaTareas.textContent = `Total de tareas: ${totalTareas}` ;
cuentaCompletadas.textContent = `Tareas completadas: ${totalCompletadas}`;
}


function cambiarCompletado(id) {
    let index = tareas.findIndex((tarea) => tarea.id == id);

    if (tarea) {
        tarea.completada = !tarea.completada;
    }
    let totalCompletadas = tareas.filter ()
}


function borrar(id) {
    const index = tareas.findIndex((ele) => ele.id == id);
    if (index !== -1) {
        tareas.splice(index, 1);
        renderList(tareas);
    }
}
