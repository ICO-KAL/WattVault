import mongoose from 'mongoose';

const inventarioSchema = new mongoose.Schema({
    producto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Producto',
        required: true
    },
    cantidad: {
        type: Number,
        required: true,
        min: 0,
        validate: Number.isSafeInteger
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Inventario', inventarioSchema);