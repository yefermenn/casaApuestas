import { connection } from "../services/mongoDb.service.js"
import { ObjectId } from "mongodb";

export const getEventoById = async (id) => {
    const conn = await connection();
    return await conn.collection("evento").findOne({ _id: new ObjectId(id) });
};

export const getEventoModel = async () => {
    const conn = await connection();
    const result = await conn.collection("evento").find({}).toArray();
    return result;
}

export const updateEventoCuotaModel = async (id, nuevaCuota) => {
  const conn = await connection();
  const result = await conn.collection("evento").findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { "cuotas.cuota_visitante": nuevaCuota } },
    { returnDocument: "after" }
  );
  return result;
};

export const deleteEventoModel = async (id) => {
  const conn = await connection();
  const result = await conn.collection("evento").deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount;
};

export const promedioCuotasModel = async () => {
  const conn = await connection();
  const result = await conn.collection("evento").aggregate([
    {
      $group: {
        _id: "$deporte",
        promedio_cuota_local: { $avg: "$cuotas.cuota_local" },
        promedio_cuota_visitante: { $avg: "$cuotas.cuota_visitante" },
        promedio_cuota_empate: { $avg: "$cuotas.cuota_empate" }
      }
    }
  ]).toArray();

  return result;
};

export const getEventoDeporteModel =  async (req) => {
    const conn = await connection()
    const deporte = req;
    const eventos = await conn.collection("evento").find({
      deporte: { $regex: new RegExp(deporte, 'i') }
    }).toArray();
    
    return eventos
};

export const getEventoCuotaModel = async (valor) => {
  const conn = await connection();
  const cuotaNum = parseFloat(valor);
  return conn.collection("evento").find({
    "cuotas.cuota_local": { $gt: cuotaNum }
  }).toArray();
};

export const postEventoModel = async (info) => {
    const conn = await connection();
    const result = await conn.collection("evento").insertOne(info);
    return result;
}

export const postEventoManyModel = async (info) => {
    const conn = await connection();
    const result = await conn.collection("evento").insertMany(info);
    return result;
}