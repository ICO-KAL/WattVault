import productosSchema from '../schemes/productos.js';
import mongoose from 'mongoose';


const crearProducto = (data) =>{
    return productosSchema.create(data);
}

const obtenerProducto = (data) =>{
    return productosSchema.findOne(data);
}

const obtenerTodosProductos = () =>{
    return productosSchema.find();
}

const actualizarProducto = (data, update) =>{
    return productosSchema.findOneAndUpdate({_id: new mongoose.Types.ObjectId(data._id)}, update, { new: true, runValidators: true });
}

const eliminarProducto = (data) =>{
    return productosSchema.findOneAndDelete(data);
}

export {
    crearProducto,
    obtenerProducto,
    obtenerTodosProductos,
    actualizarProducto,
    eliminarProducto
};