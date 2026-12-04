const equiposIniciales = [
    "Alfa-ntasmas (nunca van a clases)",
    "Los Beta-test (siempre reprobando a prueba y error)",
    "Los Gamma-zombies (llegan a primera hora sin alma después de desvelarse)",
    "Fuerza Delta-sastre (un desastre total, pero con actitud)"
];

let pendientes = [...equiposIniciales];
let enProceso = false;

const btnSortear = document.getElementById("btn-sortear");
const btnNuevaRonda = document.getElementById("btn-nueva-ronda");
const mensajeEstado = document.getElementById("mensaje-estado");
const listaTurnos = document.getElementById("lista-turnos");
const listaVacia = document.getElementById("lista-vacia");
const itemsEquipos = document.querySelectorAll("#lista-equipos li");

btnSortear.addEventListener("click", () => {
    if (enProceso || pendientes.length === 0) return;

    enProceso = true;
    btnSortear.disabled = true;
    mensajeEstado.textContent = "Sorteando...";
    mensajeEstado.className = "estado animando";

    setTimeout(() => {
        const indiceAleatorio = Math.floor(Math.random() * pendientes.length);
        const equipoElegido = pendientes.splice(indiceAleatorio, 1)[0];

        if (listaVacia) {
            listaVacia.style.display = "none";
        }

        const li = document.createElement("li");
        li.textContent = equipoElegido;
        listaTurnos.appendChild(li);

        itemsEquipos.forEach((item) => {
            if (equipoElegido.startsWith(item.dataset.equipo)) {
                item.classList.add("sorteado");
            }
        });

        enProceso = false;

        if (pendientes.length > 0) {
            mensajeEstado.textContent = "";
            mensajeEstado.className = "estado";
            btnSortear.disabled = false;
        } else {
            mensajeEstado.textContent = "Sorteo completado";
            mensajeEstado.className = "estado completado";
            btnSortear.disabled = true;
            btnNuevaRonda.style.display = "inline-block";
        }
    }, 1000);
});

btnNuevaRonda.addEventListener("click", () => {
    pendientes = [...equiposIniciales];
    enProceso = false;

    listaTurnos.innerHTML = "";
    if (listaVacia) {
        listaVacia.style.display = "block";
    }

    itemsEquipos.forEach((item) => {
        item.classList.remove("sorteado");
    });

    mensajeEstado.textContent = "";
    mensajeEstado.className = "estado";

    btnNuevaRonda.style.display = "none";
    btnSortear.disabled = false;
});