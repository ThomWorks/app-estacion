<?php
require_once "env.php";
require_once "app/core/View.php";
require_once "app/controllers/EstacionController.php";

$url = $_GET["url"] ?? "landing";
$url = explode("/", $url);

$controller = new EstacionController();

switch ($url[0]) {
    case "landing":
        $controller->landing();
        break;
    case "panel":
        $controller->panel();
        break;
    case "detalle":
        $controller->detalle($url[1] ?? null);
        break;
    default:
        echo "404";
}
