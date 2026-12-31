import mongoose from 'mongoose';
import {
    crearNotificacion,
    obtenerNotificacion,
    obtenerTodasNotificaciones,
    actualizarNotificacion,
    eliminarNotificacion
} from '../models/notificaciones.js';

function validarDatos(datos, parcial = false) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return false;
    const campos = ['usuario', 'titulo', 'mensaje', 'leida'];
    const claves = Object.keys(datos);
    if (!claves.length || claves.some((campo) => !campos.includes(campo))) return false;
    if (!parcial && ['usuario', 'titulo', 'mensaje'].some((campo) => datos[campo] === undefined)) return false;
    if (datos.usuario !== undefined && !mongoose.isObjectIdOrHexString(datos.usuario)) return false;
    for (const campo of ['titulo', 'mensaje']) {
        if (datos[campo] !== undefined &&
            (typeof datos[campo] !== 'string' || !datos[campo].trim())) return false;
    }
    if (datos.leida !== undefined && typeof datos.leida !== 'boolean') return false;
    return true;
}

function errorServidor(res, error) {
    console.error('Error al procesar la notificación:', error);
    return res.status(500).json({ error: 'Error al procesar la notificación' });
}

export async function crear(req, res) {
    if (!validarDatos(req.body)) return res.status(400).json({ error: 'Datos de notificación inválidos' });
    try {
        const notificacion = await crearNotificacion(req.body);
        return res.status(201).json({ notificacion });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function listar(req, res) {
    try {
        return res.status(200).json({ notificaciones: await obtenerTodasNotificaciones() });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function obtener(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ error: 'ID de notificación inválido' });
    try {
        const notificacion = await obtenerNotificacion({ _id: req.params.id });
        if (!notificacion) return res.status(404).json({ error: 'Notificación no encontrada' });
        return res.status(200).json({ notificacion });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function actualizar(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id) || !validarDatos(req.body, true)) {
        return res.status(400).json({ error: 'ID o datos de notificación inválidos' });
    }
    try {
        const notificacion = await actualizarNotificacion({ _id: req.params.id }, req.body);
        if (!notificacion) return res.status(404).json({ error: 'Notificación no encontrada' });
        return res.status(200).json({ notificacion });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function eliminar(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ error: 'ID de notificación inválido' });
    try {
        const notificacion = await eliminarNotificacion({ _id: req.params.id });
        if (!notificacion) return res.status(404).json({ error: 'Notificación no encontrada' });
        return res.status(200).json({ mensaje: 'Notificación eliminada' });
    } catch (error) {
        return errorServidor(res, error);
    }
}
