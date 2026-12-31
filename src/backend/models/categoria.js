import categoriaSchema from '../schemes/categoria.js';
import mongoose from 'mongoose';


const crearCategoria = ({}) =>{
    return categoriaSchema.create({});
}

const obtenerCategoria = (data) =>{
    return categoriaSchema.findOne(data);
}

const obtenerTodasCategoria = () =>{
    return categoriaSchema.find();
}

const actualizarCategoria = (data, update) =>{
    return categoriaSchema.findOneAndUpdate({_id: data._id}, update, { new: true });
}

const eliminarCategoria = (data) =>{
    return categoriaSchema.findOneAndDelete(data);
}

export {
    crearCategoria,
    obtenerCategoria,
    obtenerTodasCategoria,
    actualizarCategoria,
    eliminarCategoria
};