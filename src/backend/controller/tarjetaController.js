import mongoose from 'mongoose';
import {
    crearTarjeta,
    obtenerTarjetas,
    obtenerTarjetaPorId,
    actualizarTarjeta,
    eliminarTarjeta
} from '../models/tarjeta.js';

const datosValidos = (datos, parcial = false) => {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return false;
    const campos = ['proveedor', 'token', 'ultimosCuatro'];
    if (Object.keys(datos).some((campo) => !campos.includes(campo))) return false;
    if (!parcial && (datos.proveedor === undefined || datos.token === undefined)) return false;
    if (datos.proveedor !== undefined &&
        (typeof datos.proveedor !== 'string' || !datos.proveedor.trim())) return false;
    if (datos.token !== undefined &&
        (typeof datos.token !== 'string' || !datos.token.trim() ||
        /^[\d\s-]+$/.test(datos.token))) return false;
    if (parcial && ((datos.proveedor === undefined) !== (datos.token === undefined))) return false;
    if (datos.ultimosCuatro !== undefined &&
        (typeof datos.ultimosCuatro !== 'string' || !/^\d{4}$/.test(datos.ultimosCuatro))) return false;
    return Object.keys(datos).length > 0;
};

const tarjetaPublica = (tarjeta) => {
    const { _id, proveedor, ultimosCuatro } = tarjeta.toObject();
    return { _id, proveedor, ultimosCuatro };
};

const errorServidor = (res, error) => {
    console.error('Error al procesar la tarjeta:', error.name);
    return res.status(500).json({ error: 'Error al procesar la tarjeta' });
};

export async function crear(req, res) {
    if (!datosValidos(req.body)) {
        return res.status(400).json({ error: 'Datos de tarjeta inválidos' });
    }
    try {
        const tarjeta = await crearTarjeta(req.body);
        return res.status(201).json({ tarjeta: tarjetaPublica(tarjeta) });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function listar(req, res) {
    try {
        const tarjetas = await obtenerTarjetas();
        return res.status(200).json({ tarjetas: tarjetas.map(tarjetaPublica) });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function obtener(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'ID de tarjeta inválido' });
    }
    try {
        const tarjeta = await obtenerTarjetaPorId(req.params.id);
        if (!tarjeta) return res.status(404).json({ error: 'Tarjeta no encontrada' });
        return res.status(200).json({ tarjeta: tarjetaPublica(tarjeta) });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function actualizar(req, res) {
    if (!mongoose.isValidObjectId(req.params.id) || !datosValidos(req.body, true)) {
        return res.status(400).json({ error: 'ID o datos de tarjeta inválidos' });
    }
    try {
        const tarjeta = await actualizarTarjeta(req.params.id, req.body);
        if (!tarjeta) return res.status(404).json({ error: 'Tarjeta no encontrada' });
        return res.status(200).json({ tarjeta: tarjetaPublica(tarjeta) });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function eliminar(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'ID de tarjeta inválido' });
    }
    try {
        const tarjeta = await eliminarTarjeta(req.params.id);
        if (!tarjeta) return res.status(404).json({ error: 'Tarjeta no encontrada' });
        return res.status(200).json({ mensaje: 'Tarjeta eliminada' });
    } catch (error) {
        return errorServidor(res, error);
    }
}
