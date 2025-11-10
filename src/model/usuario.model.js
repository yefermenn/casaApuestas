import { connection } from "../services/mongoDb.service.js"
import { ObjectId } from "mongodb";

export const getUsuarioById = async (id) => {
    const conn = await connection();
    return await conn.collection("usuario").findOne({ _id: new ObjectId(id) });
};

export const getUsuarioModel = async () => {
    const conn = await connection();
    const result = await conn.collection("usuario").find({}).toArray();
    return result;
}

export const getUsuarioSaldoModel = async (req) => {
    const conn = await connection();
    const valor = parseInt(req);
    const result = await conn.collection("usuario").find({ saldo: { $gt: valor } }).toArray();
    return result;
};

export const updateUsuarioSaldoModel = async(id, valor) =>{
    const conn = await connection();
    const result = await conn.collection("usuario").findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $inc: { saldo: valor } },
        { new: true }
    );

    if (!result) result = res.status(404).json({ msg: "Usuario no encontrado" });

    return result;
  }

export const getUsuarioDeporteModel = async (deporte) => {
  const conn = await connection();

  const pipeline = [
    {
      $lookup: {
        from: "evento",
        localField: "evento",
        foreignField: "_id",
        as: "evento_doc"
      }
    },
    { $unwind: "$evento_doc" },
    { $match: { "evento_doc.deporte": deporte } },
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
      $group: {
        _id: "$usuario_doc._id",
        correo: { $first: "$usuario_doc.correo" },
        pais: { $first: "$usuario_doc.pais" }
      }
    },
    {
      $project: {
        _id: 1,
        correo: 1,
        pais: 1
      }
    }
  ];

  return conn.collection("apuesta").aggregate(pipeline).toArray();
};

export const postUsuarioModel = async (info) => {
    const conn = await connection();
    const result = await conn.collection("usuario").insertOne(info);
    return result;
}

export const postUsuarioManyModel = async (info) => {
    const conn = await connection();
    const result = await conn.collection("usuario").insertMany(info);
    return result;
}

export const deleteUsuarioModel = async (id) => {
  const conn = await connection();
  await conn.collection("apuesta").deleteMany({ usuario: new ObjectId(id) });
  const result = await conn.collection("usuario").deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount;
};

export const totalApostadoPorUsuarioModel = async () => {
  const conn = await connection();
  const result = await conn.collection("apuesta").aggregate([
    {
      $group: {
        _id: "$usuario",
        total_apostado: { $sum: "$monto_apostado" }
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
        total_apostado: 1
      }
    }
  ]).toArray();

  return result;
};

export const getLookUpModel = async () => {
  try {
    const conn = await connection();

    const result = await conn.collection("apuesta").aggregate([
      {
        $lookup: {
          from: "usuario",
          localField: "usuario",
          foreignField: "_id",
          as: "usuario_info"
        }
      },
      { $unwind: "$usuario_info" },

      {
        $lookup: {
          from: "evento",
          localField: "evento",
          foreignField: "_id",
          as: "evento_info"
        }
      },
      { $unwind: "$evento_info" },

      {
        $project: {
          _id: 0,
          nombre_usuario: "$usuario_info.nombre",
          deporte_evento: "$evento_info.deporte",
          monto_apostado: 1,
          posible_ganancia: 1,
          estado: 1
        }
      }
    ]).toArray();

    return result;

  } catch (error) {
    console.error("Error consultando apuestas:", error);
  }
};
