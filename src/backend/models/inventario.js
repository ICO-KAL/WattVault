import inventarioSchema from '../schemes/inventario.js';
import mongoose from 'mongoose';

const crearInventario = (data) =>{
    return inventarioSchema.create(data);
}

const obtenerInventario = (data) =>{
    return inventarioSchema.findOne(data);
}

const obtenerTodosInventario = () =>{
    return inventarioSchema.find();
}

const actualizarInventario = (data, update) =>{
    return inventarioSchema.findOneAndUpdate({_id: new mongoose.Types.ObjectId(data._id)}, update, { new: true, runValidators: true });
}

const eliminarInventario = (data) =>{
    return inventarioSchema.findOneAndDelete(data);
}

export {
    crearInventario,
    obtenerInventario,
    obtenerTodosInventario,
    actualizarInventario,
    eliminarInventario
};