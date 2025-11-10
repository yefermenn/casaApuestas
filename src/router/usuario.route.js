import { Router } from "express";
import Usuario from "../controller/usuario.controller.js";

const router = Router();

router.get("/", Usuario.getUsuario);
router.get("/saldo/:saldo", Usuario.getUsuarioSaldo);
router.post("/", Usuario.postUsuario);
router.get("/deporte/:deporte", Usuario.getUsuarioDeporte);
router.patch("/saldo", Usuario.updateUsuarioSaldo);
router.delete("/", Usuario.deleteUsuario)
router.get("/totalApostado", Usuario.getTotalApostadoPorUsuario);
router.get("/lookUp", Usuario.getLookUp)

export default router;