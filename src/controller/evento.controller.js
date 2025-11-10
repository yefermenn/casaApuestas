import { getEventoModel, 
    postEventoManyModel, 
    postEventoModel, 
    getEventoDeporteModel, 
    getEventoCuotaModel,
    updateEventoCuotaModel,
    deleteEventoModel,
    promedioCuotasModel
} from "../model/evento.model.js";


export const getEvento = async (req, res)=> {
    const result = await getEventoModel();
    res.json({msg: "hola evento", data: result})
}

export const getEventoPorDeporte = async (req, res)=> {
    const result = await getEventoDeporteModel(req.params.deporte)
    res.json({msg: "hola evento deporte", data: result});
}

export const getEventoPorCuota = async (req, res)=> {
    const result = await getEventoCuotaModel(req.params.cuota)
    res.json({msg: "hola evento cuotas", data: result});
}

export const updateEventoCuota = async (req, res)=>{
    const { id, cuota } = req.body;
    const result = await updateEventoCuotaModel(id, cuota);
    if (!result) {
      return res.status(404).json({ error: true, message: "Evento no encontrado" });
    }
    res.json({msg: "actualizada la cuota", data: result});
}

export const deleteEvento = async (req, res) => {
    const id = req.body;
    const deleted = await deleteEventoModel(id);

    if (deleted === 0) {
      return res.status(404).json({ error: true, message: "Evento no encontrado" });
    }

    res.json({ msg: "Evento eliminado correctamente" });
};
export const postEvento = async (req, res) =>{
    const info = req.body;
    const result = (info.length) ? 
    await postEventoManyModel(info) :
    await postEventoModel(info)
    res.json({msg: "post evento", result})
}

export const getPromedioCuotas = async (req, res) => {
    const result = await promedioCuotasModel();
    res.json(result);
};


export default {
    getEvento, 
    postEvento,
    getEventoPorDeporte,
    getEventoPorCuota,
    updateEventoCuota,
    deleteEvento,
    getPromedioCuotas
}