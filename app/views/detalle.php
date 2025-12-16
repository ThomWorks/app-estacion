<h2>Detalle de estación</h2>

<p><strong>ChipID:</strong> <?= $chipid ?></p>

<div id="info"></div>

<script>
fetch("<?= API_URL ?>/estacion/<?= $chipid ?>")
.then(res => res.json())
.then(data => {
    document.getElementById("info").innerHTML = `
        <p><strong>Apodo:</strong> ${data.apodo}</p>
        <p><strong>Ubicación:</strong> ${data.ubicacion}</p>
    `;
});
</script>
