import mongoose from 'mongoose';
import {
    crearProducto,
    obtenerProducto,
    obtenerTodosProductos,
    actualizarProducto,
    eliminarProducto
} from '../models/productos.js';

function validarDatos(datos, parcial = false) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return false;
    const campos = ['nombre', 'descripcion', 'precioCentavos', 'categoria', 'isActive'];
    const claves = Object.keys(datos);
    if (!claves.length || claves.some((campo) => !campos.includes(campo))) return false;
    if (!parcial && ['nombre', 'descripcion', 'precioCentavos', 'categoria']
        .some((campo) => datos[campo] === undefined)) return false;
    for (const campo of ['nombre', 'descripcion']) {
        if (datos[campo] !== undefined &&
            (typeof datos[campo] !== 'string' || !datos[campo].trim())) return false;
    }
    if (datos.precioCentavos !== undefined &&
        (!Number.isSafeInteger(datos.precioCentavos) || datos.precioCentavos < 0)) return false;
    if (datos.categoria !== undefined && !mongoose.isObjectIdOrHexString(datos.categoria)) return false;
    if (datos.isActive !== undefined && typeof datos.isActive !== 'boolean') return false;
    return true;
}

function errorServidor(res, error) {
    console.error('Error al procesar el producto:', error);
    return res.status(500).json({ error: 'Error al procesar el producto' });
}

export async function crear(req, res) {
    if (!validarDatos(req.body)) return res.status(400).json({ error: 'Datos de producto inválidos' });
    try {
        const producto = await crearProducto(req.body);
        return res.status(201).json({ producto });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function listar(req, res) {
    try {
        return res.status(200).json({ productos: await obtenerTodosProductos() });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function obtener(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ error: 'ID de producto inválido' });
    try {
        const producto = await obtenerProducto({ _id: req.params.id });
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
        return res.status(200).json({ producto });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function actualizar(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id) || !validarDatos(req.body, true)) {
        return res.status(400).json({ error: 'ID o datos de producto inválidos' });
    }
    try {
        const producto = await actualizarProducto({ _id: req.params.id }, req.body);
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
        return res.status(200).json({ producto });
    } catch (error) {
        return errorServidor(res, error);
    }
}

export async function eliminar(req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(400).json({ error: 'ID de producto inválido' });
    try {
        const producto = await eliminarProducto({ _id: req.params.id });
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
        return res.status(200).json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        return errorServidor(res, error);
    }
}
