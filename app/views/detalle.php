<?php
$chipid = $_GET['url'] ?? '';
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Detalle de la estación</title>

    <!-- CSS con ruta ABSOLUTA -->
    <link rel="stylesheet" href="/alumno/6921/app-estacion/public/css/styles.css">

    <!-- Chart.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

<h2>Detalle de la estación</h2> 

<p id="nombreEstacion"></p>
<p id="ubicacion"></p>

<canvas id="tempChart"></canvas>
<canvas id="humChart"></canvas>
<canvas id="windChart"></canvas>
<canvas id="presChart"></canvas>
<canvas id="fireChart"></canvas>

<script>
    const CHIPID = "713630";
</script>

<!-- JS con ruta ABSOLUTA -->
<script src="/alumno/6921/app-estacion/public/js/detalle.js"></script>

</body>
</html>
