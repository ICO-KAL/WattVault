import mongoose from 'mongoose';

const tarjetaSchema = new mongoose.Schema({
    proveedor: {
        type: String,
        required: true,
        trim: true
    },
    token: {
        type: String,
        required: true,
        select: false
    },
    ultimosCuatro: {
        type: String,
        match: /^\d{4}$/
    }
});

export default mongoose.model('Tarjeta', tarjetaSchema);
