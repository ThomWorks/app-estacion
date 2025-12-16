const lista = document.getElementById("lista");
const template = document.getElementById("tpl-estacion");

async function cargarEstaciones() {
    try {
        const response = await fetch(
            "https://mattprofe.com.ar/proyectos/app-estacion/datos.php?chipid=713630&cant=1",
            { cache: "no-store" }
        );

        const data = await response.json(); // ← ES ARRAY

        data.forEach(est => {
            const clone = template.content.cloneNode(true);

            clone.querySelector(".estacion").textContent = est.estacion;
            clone.querySelector(".ubicacion").textContent = est.ubicacion;
            clone.querySelector(".temperatura").textContent =
                est.temperatura + " °C";

            clone.querySelector("button").onclick = () => {
                window.location.href =
                    "index.php?url=detalle/" + est.chipid;
            };

            lista.appendChild(clone);
        });

    } catch (error) {
        console.error("ERROR FETCH:", error);
    }
}

cargarEstaciones();
