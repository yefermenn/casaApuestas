import { getUsuarioModel , 
    postUsuarioModel, 
    postUsuarioManyModel, 
    getUsuarioSaldoModel,
    getUsuarioDeporteModel, 
    updateUsuarioSaldoModel,
    deleteUsuarioModel,
    totalApostadoPorUsuarioModel,
    getLookUpModel
} from "../model/usuario.model.js";

export const getUsuario = async ( _ , res)=> {
    const result = await getUsuarioModel();
    res.json({msg: "hola Usuario", data: result})
}

export const getUsuarioSaldo = async ( req , res)=> {
    const result = await getUsuarioSaldoModel(req.params.saldo);
    res.json({msg: "hola Usuario", data: result})
}

export const getUsuarioDeporte = async ( req , res)=> {
    const result = await getUsuarioDeporteModel(req.params.deporte)
    res.json({msg: "hola usuario Deporte", data: result});
}

export const updateUsuarioSaldo = async ( req, res)=> {
    const { id, valor } = req.body;
    const result = await updateUsuarioSaldoModel(id,valor);
    res.json({msg: "respueta proce:", data:result});
}

export const postUsuario = async (req, res) =>{
    const info = req.body;
    const result = (info.length) ? 
    await postUsuarioManyModel(info) :
    await postUsuarioModel(info)
    res.json({msg: "post Usuario", result})
} 

export const deleteUsuario= async (req, res) =>{
    const id = req.body;
    const deleted = await deleteUsuarioModel(id);
    if (deleted === 0) {
      return res.status(404).json({ error: true, message: "Usuario no encontrado" });
    }
    res.json({ msg: "Usuario y apuestas asociadas eliminadas correctamente" });
}

export const getTotalApostadoPorUsuario = async (req, res) => {
    const result = await totalApostadoPorUsuarioModel();
    res.json(result);
};

export const getLookUp = async (req, res) => {
    const result = await getLookUpModel();
    res.json(result);
}

export default {
    getUsuario, 
    postUsuario,
    getUsuarioSaldo,
    getUsuarioDeporte,
    updateUsuarioSaldo,
    deleteUsuario,
    getTotalApostadoPorUsuario,
    getLookUp
}