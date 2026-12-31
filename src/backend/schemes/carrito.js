import mongoose from 'mongoose';

const carritoSchema = new mongoose.Schema({
    productos: {
        type: Array,
        required: true
    },
    total: {
        type: Number,
        required: true
    }
});

export default mongoose.model('Carrito', carritoSchema);