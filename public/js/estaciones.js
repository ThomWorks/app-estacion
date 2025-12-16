const lista = document.getElementById("lista");
const template = document.getElementById("tpl-estacion");

async function cargarEstaciones() {
    const response = await fetch(
        "https://mattprofe.com.ar/proyectos/app-estacion/api/estaciones"
    );
    const estaciones = await response.json();

    estaciones.forEach(est => {
        const clone = template.content.cloneNode(true);

        clone.querySelector(".apodo").textContent = est.apodo;
        clone.querySelector(".ubicacion").textContent = est.ubicacion;
        clone.querySelector(".visitas").textContent = est.visitas;

        clone.querySelector("button").onclick = () => {
            window.location.href = `detalle/${est.chipid}`;
        };

        lista.appendChild(clone);
    });
}

cargarEstaciones();
