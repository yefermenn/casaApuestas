import { Router } from "express";
import Evento from "../controller/evento.controller.js";

const router = Router();

router.get("/", Evento.getEvento);
router.get("/deporte/:deporte", Evento.getEventoPorDeporte);
router.get("/cuota/:cuota",Evento.getEventoPorCuota)
router.post("/", Evento.postEvento);
router.patch("/cuota", Evento.updateEventoCuota);
router.delete("/",Evento.deleteEvento)
router.get("/prom", Evento.getPromedioCuotas)


export default router;