import mongoose from 'mongoose';
import {
    crearCarrito,
    obtenerCarritos,
    obtenerCarritoPorId,
    actualizarCarrito,
    eliminarCarrito
} from '../models/carrito.js';

const datosValidos = (datos, parcial = false) => {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return false;
    if (!parcial && (!Array.isArray(datos.productos) || datos.total === undefined)) return false;
    if (datos.productos !== undefined && !Array.isArray(datos.productos)) return false;
    if (datos.total !== undefined &&
        (typeof datos.total !== 'number' || !Number.isFinite(datos.total) || datos.total < 0)) return false;
    return datos.productos !== undefined || datos.total !== undefined;
};

const errorServidor = (res, error) => {
    console.error(error);
    return res.status(500).json({ error: 'Error al procesar el carrito' });
};

export async function crear(req, res) {
    if (!datosValidos(req.body)) {
        return res.status(400).json({ error: 'Productos y total válidos son obligatorios' });
    }
    try {
        const carrito = await crearCarrito({ productos: req.body.productos, total: req.body.total });
        return res.status(201).json({ carrito });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function listar(req, res) {
    try {
        return res.status(200).json({ carritos: await obtenerCarritos() });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function obtener(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'ID de carrito inválido' });
    }
    try {
        const carrito = await obtenerCarritoPorId(req.params.id);
        if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });
        return res.status(200).json({ carrito });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function actualizar(req, res) {
    if (!mongoose.isValidObjectId(req.params.id) || !datosValidos(req.body, true)) {
        return res.status(400).json({ error: 'ID o datos del carrito inválidos' });
    }
    const datos = {};
    if (req.body.productos !== undefined) datos.productos = req.body.productos;
    if (req.body.total !== undefined) datos.total = req.body.total;
    try {
        const carrito = await actualizarCarrito(req.params.id, datos);
        if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });
        return res.status(200).json({ carrito });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function eliminar(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'ID de carrito inválido' });
    }
    try {
        const carrito = await eliminarCarrito(req.params.id);
        if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });
        return res.status(200).json({ mensaje: 'Carrito eliminado' });
    } catch (error) {
        return errorServidor(res, error);
    }
}
