import { connection } from "../services/mongoDb.service.js"
import { ObjectId } from "mongodb";

export const getApuestaModel = async () => {
    const conn = await connection();
    const result = await conn.collection("apuesta").find({}).toArray();
    return result;
}

export const getEnCursoApuestaModel = async() =>{
    const conn = await connection();
    const pipeline = [
    { $match: { estado: "en_curso" } },

    {
      $lookup: {
        from: "usuario",
        localField: "usuario",
        foreignField: "_id",
        as: "usuario_doc"
      }
    },
    { $unwind: "$usuario_doc" },

    {
      $lookup: {
        from: "evento",
        localField: "evento",
        foreignField: "_id",
        as: "evento_doc"
      }
    },
    { $unwind: "$evento_doc" },

    {
      $project: {
        _id: 1,
        posible_ganancia: 1,
        "usuario_nombre": "$usuario_doc.nombre",
        "evento_deporte": "$evento_doc.deporte"
      }
    }
  ];
  return conn.collection("apuesta").aggregate(pipeline).toArray()
}

export const updateApuestaEstadoModel = async (id, nuevoEstado) => {
  const conn = await connection();
  const result = await conn.collection("apuesta").findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { estado: nuevoEstado } },
    { returnDocument: "after" }
  );
  return result;
};

export const postApuestaModel = async (info) => {
    const conn = await connection();
    const result = await conn.collection("apuesta").insertOne(info);
    return result;
}

export const postApuestaManyModel = async (info) => {
    const conn = await connection();
    const result = await conn.collection("apuesta").insertMany(info);
    return result;
}
export const mayorGananciaAcumuladaModel = async () => {
  const conn = await connection();
  const result = await conn.collection("apuesta").aggregate([
    {
      $group: {
        _id: "$usuario",
        ganancia_total: { $sum: "$posible_ganancia" }
      }
    },
    {
      $lookup: {
        from: "usuario",
        localField: "_id",
        foreignField: "_id",
        as: "usuario"
      }
    },
    { $unwind: "$usuario" },
    {
      $project: {
        _id: 0,
        nombre: "$usuario.nombre",
        correo: "$usuario.correo",
        ganancia_total: 1
      }
    },
    { $sort: { ganancia_total: -1 } }
  ]).toArray();

  return result;
};