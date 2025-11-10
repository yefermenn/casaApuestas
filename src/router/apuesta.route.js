import { Router } from "express";
import Apuesta from "../controller/apuesta.controller.js";

const router = Router();

router.get("/", Apuesta.getApuestas);
router.get("/en-curso", Apuesta.getApuestaEnCurso)
router.post("/", Apuesta.postApuesta);
router.patch("/estado",Apuesta.updateApuestaEstado);
router.get("/mayor",Apuesta.getUsuariosMayorGanancia)

export default router;