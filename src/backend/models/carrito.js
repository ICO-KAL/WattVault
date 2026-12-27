import carritoSchema from '../schemes/carrito.js';

const crearCarrito = (datos) => {
    return carritoSchema.create(datos);
};
const obtenerCarritos = () => {
    return carritoSchema.find();
};
const obtenerCarritoPorId = (id) =>  {
    return carritoSchema.findById(id);
};
const actualizarCarrito = (id, datos) => {
    return carritoSchema.findByIdAndUpdate(
        id, datos, { new: true, runValidators: true }
    );
};
const eliminarCarrito = (id) => {
    return carritoSchema.findByIdAndDelete(id);
};

export { crearCarrito, obtenerCarritos, obtenerCarritoPorId, actualizarCarrito, eliminarCarrito };