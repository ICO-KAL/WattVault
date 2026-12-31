import mongoose from 'mongoose';
import adminSchema from '../schemes/admin.js';


const createAdmin = async (adminData) => {
    return await adminSchema.create(adminData);
};

const getAdminById = async (adminId) => {
    return await adminSchema.findById(new mongoose.Types.ObjectId(adminId));
};

const getAdminByUsername = async (username) => {
    return await adminSchema.findOne({ username });
};

const getAllAdmins = async () => {
    return await adminSchema.find().select('-password');
};

const updateAdmin = async (adminId, updateData) => {
    return await adminSchema.findByIdAndUpdate(
        new mongoose.Types.ObjectId(adminId),
        updateData,
        { new: true, runValidators: true }
    ).select('-password');
};

const deleteAdmin = async (adminId) => {
    return await adminSchema.findByIdAndDelete(new mongoose.Types.ObjectId(adminId));
};

export {
    createAdmin,
    getAdminById,
    getAdminByUsername,
    getAllAdmins,
    updateAdmin,
    deleteAdmin
};