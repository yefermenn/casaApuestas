import { postApuestaModel, 
    postApuestaManyModel,
    getApuestaModel,
    getEnCursoApuestaModel,
    updateApuestaEstadoModel,
    mayorGananciaAcumuladaModel
} from "../model/apuesta.model.js"
import { getUsuarioById } from "../model/usuario.model.js";
import { getEventoById } from "../model/evento.model.js";
import { ObjectId } from "mongodb";

export const getApuestas = async(req, res) =>{
    const apuestas = await getApuestaModel();
    res.json(apuestas);
}

export const getApuestaEnCurso = async(req, res) =>{
    const apuestas = await getEnCursoApuestaModel()
    res.json(apuestas)
}

export const updateApuestaEstado = async (req, res) =>{
    const { id, estado } = req.body;
    if (!estado || (estado !== "ganada" && estado !== "perdida" && estado !== "en_curso")) {
      return res.status(400).json({ error: true, message: "estado inválido" });
    }
    const apuestaActualizada = await updateApuestaEstadoModel(id, estado);
    if (!apuestaActualizada) {
      return res.status(404).json({ error: true, message: "Apuesta no encontrada" });
    }
    res.json({ msg: "Estado actualizado", apuesta: apuestaActualizada });
}

export const postApuesta = async (req, res) => {
    try {
        const body = req.body;

        const apuestas = Array.isArray(body) ? body : [body];

        for (let apuesta of apuestas) {

            if (!apuesta.usuario || !apuesta.evento) {
                return res.status(400).json({
                    error: true,
                    message: "Cada apuesta debe incluir usuario y evento"
                });
            }

            const usuario = await getUsuarioById(apuesta.usuario);
            if (!usuario) {
                return res.status(400).json({
                    error: true,
                    message: `El usuario ${apuesta.usuario} no existe`
                });
            }

            const evento = await getEventoById(apuesta.evento);
            if (!evento) {
                return res.status(400).json({
                    error: true,
                    message: `El evento ${apuesta.evento} no existe`
                });
            }

            apuesta.usuario = new ObjectId(apuesta.usuario);
            apuesta.evento = new ObjectId(apuesta.evento);
        }

        if (!Array.isArray(body)) {
            const result = await postApuestaModel(body);
            return res.json({ msg: "Apuesta guardada", result });
        }

        const result = await postApuestaManyModel(apuestas);
        res.json({ msg: "Apuestas guardadas", result });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: true,
            message: "Error en el servidor"
        });
    }
};

export const getUsuariosMayorGanancia = async (req, res) => {
    const result = await mayorGananciaAcumuladaModel();
    res.json(result);
};



export default {
    getApuestas, 
    postApuesta,
    getApuestaEnCurso,
    updateApuestaEstado,
    getUsuariosMayorGanancia
}