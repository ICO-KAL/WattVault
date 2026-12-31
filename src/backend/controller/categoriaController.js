import mongoose from 'mongoose';
import Categoria from '../schemes/categoria.js';
import {
    obtenerCategoria,
    obtenerTodasCategoria,
    actualizarCategoria,
    eliminarCategoria
} from '../models/categoria.js';

function validarDatos(datos, parcial = false) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return false;
    const campos = ['nombre', 'descripcion', 'isActive'];
    const claves = Object.keys(datos);
    if (!claves.length || claves.some((campo) => !campos.includes(campo))) return false;
    if (!parcial && (datos.nombre === undefined || datos.descripcion === undefined)) return false;
    if (datos.nombre !== undefined && (typeof datos.nombre !== 'string' || !datos.nombre.trim())) return false;
    if (datos.descripcion !== undefined &&
        (typeof datos.descripcion !== 'string' || !datos.descripcion.trim())) return false;
    if (datos.isActive !== undefined && typeof datos.isActive !== 'boolean') return false;
    return true;
}

function errorServidor(res, error) {
    console.error('Error al procesar la categoría:', error);
    return res.status(500).json({ error: 'Error al procesar la categoría' });
}

export async function crear(req, res) {
    if (!validarDatos(req.body)) {
        return res.status(400).json({ error: 'Datos de categoría inválidos' });
    }
    try {
        const categoria = await Categoria.create(req.body);
        return res.status(201).json({ categoria });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function listar(req, res) {
    try {
        const categorias = await obtenerTodasCategoria();
        return res.status(200).json({ categorias });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function obtener(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'ID de categoría inválido' });
    }
    try {
        const categoria = await obtenerCategoria({ _id: req.params.id });
        if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
        return res.status(200).json({ categoria });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function actualizar(req, res) {
    if (!mongoose.isValidObjectId(req.params.id) || !validarDatos(req.body, true)) {
        return res.status(400).json({ error: 'ID o datos de categoría inválidos' });
    }
    try {
        const categoria = await actualizarCategoria({ _id: req.params.id }, req.body);
        if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
        return res.status(200).json({ categoria });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function eliminar(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'ID de categoría inválido' });
    }
    try {
        const categoria = await eliminarCategoria({ _id: req.params.id });
        if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada' });
        return res.status(200).json({ mensaje: 'Categoría eliminada' });
    } catch (error) {
        return errorServidor(res, error);
    }
}
