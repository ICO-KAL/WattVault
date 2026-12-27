import tarjetaSchema from '../schemes/tarjeta.js';

const crearTarjeta = (datos) => tarjetaSchema.create(datos);
const obtenerTarjetas = () => tarjetaSchema.find();
const obtenerTarjetaPorId = (id) => tarjetaSchema.findById(id);
const actualizarTarjeta = (id, datos) => tarjetaSchema.findByIdAndUpdate(
    id, datos, { new: true, runValidators: true }
);
const eliminarTarjeta = (id) => tarjetaSchema.findByIdAndDelete(id);

export { crearTarjeta, obtenerTarjetas, obtenerTarjetaPorId, actualizarTarjeta, eliminarTarjeta };
