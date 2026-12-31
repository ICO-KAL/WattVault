import mongoose from 'mongoose';
import {
    crearInventario,
    obtenerInventario,
    obtenerTodosInventario,
    actualizarInventario,
    eliminarInventario
} from '../models/inventario.js';

function validarDatos(datos, parcial = false) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return false;
    const claves = Object.keys(datos);
    if (!claves.length || claves.some((campo) => !['producto', 'cantidad'].includes(campo))) return false;
    if (!parcial && (datos.producto === undefined || datos.cantidad === undefined)) return false;
    if (datos.producto !== undefined && !mongoose.isObjectIdOrHexString(datos.producto)) return false;
    if (datos.cantidad !== undefined &&
        (!Number.isSafeInteger(datos.cantidad) || datos.cantidad < 0)) return false;
    return true;
}

function errorServidor(res, error) {
    console.error('Error al procesar el inventario:', error);
    return res.status(500).json({ error: 'Error al procesar el inventario' });
}

export async function crear(req, res) {
    if (!validarDatos(req.body)) return res.status(400).json({ error: 'Datos de inventario inválidos' });
    try {
        const inventario = await crearInventario(req.body);
        return res.status(201).json({ inventario });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function listar(req, res) {
    try {
        return res.status(200).json({ inventarios: await obtenerTodosInventario() });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function obtener(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ error: 'ID de inventario inválido' });
    try {
        const inventario = await obtenerInventario({ _id: req.params.id });
        if (!inventario) return res.status(404).json({ error: 'Inventario no encontrado' });
        return res.status(200).json({ inventario });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function actualizar(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id) || !validarDatos(req.body, true)) {
        return res.status(400).json({ error: 'ID o datos de inventario inválidos' });
    }
    try {
        const inventario = await actualizarInventario({ _id: req.params.id }, req.body);
        if (!inventario) return res.status(404).json({ error: 'Inventario no encontrado' });
        return res.status(200).json({ inventario });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function eliminar(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ error: 'ID de inventario inválido' });
    try {
        const inventario = await eliminarInventario({ _id: req.params.id });
        if (!inventario) return res.status(404).json({ error: 'Inventario no encontrado' });
        return res.status(200).json({ mensaje: 'Inventario eliminado' });
    } catch (error) {
        return errorServidor(res, error);
    }
}
