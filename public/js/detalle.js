let tempChart, humChart, windChart, presChart, fireChart;


async function obtenerDatos() {
const response = await fetch(
`https://mattprofe.com.ar/proyectos/app-estacion/datos.php?chipid=${CHIPID}&cant=10`,
{ cache: "no-store" }
);
return await response.json();
}


function crearGrafico(ctx, titulo, datos, color) {
return new Chart(ctx, {
type: 'line',
data: {
labels: datos.map((_, i) => i + 1),
datasets: [{
label: titulo,
data: datos,
borderColor: color,
fill: false
}]
}
});
}


async function cargarGraficos() {
const data = await obtenerDatos();
const est = data[0];


document.getElementById("nombreEstacion").textContent = est.estacion;
document.getElementById("ubicacion").textContent = est.ubicacion;


const temps = data.map(d => d.temperatura);
const hums = data.map(d => d.humedad);
const winds = data.map(d => d.viento);
const press = data.map(d => d.presion);
const fires = data.map(d => d.riesgo_incendio);


if (!tempChart) {
tempChart = crearGrafico(tempChart = document.getElementById('tempChart'), 'Temperatura (°C)', temps, 'red');
humChart = crearGrafico(document.getElementById('humChart'), 'Humedad (%)', hums, 'blue');
windChart = crearGrafico(document.getElementById('windChart'), 'Viento (km/h)', winds, 'green');
presChart = crearGrafico(document.getElementById('presChart'), 'Presión (hPa)', press, 'orange');
fireChart = crearGrafico(document.getElementById('fireChart'), 'Riesgo de incendio', fires, 'purple');
} else {
tempChart.data.datasets[0].data = temps;
humChart.data.datasets[0].data = hums;
windChart.data.datasets[0].data = winds;
presChart.data.datasets[0].data = press;
fireChart.data.datasets[0].data = fires;


tempChart.update();
humChart.update();
windChart.update();
presChart.update();
fireChart.update();
}
}


cargarGraficos();
setInterval(cargarGraficos, 60000);