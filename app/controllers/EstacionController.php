<?php

class EstacionController {

    public function landing() {
        View::render("landing");
    }

    public function panel() {
        View::render("panel");
    }

    public function detalle($chipid) {
        View::render("detalle", ["chipid" => $chipid]);
    }
}
