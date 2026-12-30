import tarjetaSchema from '../schemes/tarjeta.js';
import mongoose from 'mongoose';

//const crearTarjeta = (datos) => tarjetaSchema.create(datos);
const crearTarjeta = (datos) =>{
    return tarjetaSchema.create(datos);
}

const obtenerTarjetas = (numero) => {
    return tarjetaSchema.findOne({ numero });
};

const obtenerTarjetaPorId = (id) => {
    return tarjetaSchema.findById({_id: new mongoose.Types.ObjectId(id)});
};
const actualizarTarjeta = (id, datos) => {
    return tarjetaSchema.findByIdAndUpdate({_id: new mongoose.Types.ObjectId(id)}, datos, { new: true, runValidators: true });
}
const eliminarTarjeta = (id) => {
    return tarjetaSchema.findByIdAndDelete({_id: new mongoose.Types.ObjectId(id)});
};

export { crearTarjeta, obtenerTarjetas, obtenerTarjetaPorId, actualizarTarjeta, eliminarTarjeta };
