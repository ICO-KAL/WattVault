import notificacionesSchema from '../schemes/notificaciones.js';
import mongoose from 'mongoose';

const crearNotificacion = (data) =>{
    return notificacionesSchema.create(data);
}

const obtenerNotificacion = (data) =>{
    return notificacionesSchema.findOne(data);
}

const obtenerTodasNotificaciones = () =>{
    return notificacionesSchema.find();
}

const actualizarNotificacion = (data, update) =>{
    return notificacionesSchema.findOneAndUpdate({_id: new mongoose.Types.ObjectId(data._id)}, update, { new: true, runValidators: true });
}

const eliminarNotificacion = (data) =>{
    return notificacionesSchema.findOneAndDelete(data);
}

export {
    crearNotificacion,
    obtenerNotificacion,
    obtenerTodasNotificaciones,
    actualizarNotificacion,
    eliminarNotificacion
};