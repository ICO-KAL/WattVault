import bcrypt from 'bcrypt';
import {
    createAdmin,
    getAdminById,
    getAdminByUsername,
    getAllAdmins,
    updateAdmin,
    deleteAdmin
} from '../models/admin.js';
import { generateToken } from '../helpers/user.js';
import { publicAdmin } from '../helpers/adminController.js';

export async function registerAdmin(req, res) {
    try {
        const { username, password } = req.body;
        if (typeof username !== 'string' || typeof password !== 'string' ||
            !username.trim() || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }
        if (password.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters' });
        }

        const existingAdmin = await getAdminByUsername(username.trim());
        if (existingAdmin) {
            return res.status(409).json({ error: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const admin = await createAdmin({
            username: username.trim(),
            password: hashedPassword
        });
        const token = generateToken({ ...admin.toObject(), role: 'admin' });

        return res.status(201).json({
            admin: publicAdmin(admin),
            token
        });
    } catch (error) {
        console.error(error);
        if (error.code === 11000) {
            return res.status(409).json({ error: 'Username already exists' });
        }
        return res.status(500).json({ error: error.message });
    }
}

export async function loginAdmin(req, res) {
    try {
        const { username, password } = req.body;
        if (typeof username !== 'string' || typeof password !== 'string' ||
            !username.trim() || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        const admin = await getAdminByUsername(username.trim());
        if (!admin) {
            return res.status(404).json({ error: 'Admin not found' });
        }
        if (!admin.isActive) {
            return res.status(403).json({ error: 'Admin account is disabled' });
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        const token = generateToken({ ...admin.toObject(), role: 'admin' });
        return res.status(200).json({
            admin: publicAdmin(admin),
            token
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
}

// todos los administradores

export async function getAdmins(req, res) {
    try {
        const admins = await getAllAdmins();
        return res.status(200).json({ admins });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
}

export async function getAdmin(req, res) {
    try {
        const admin = await getAdminById(req.params.id);
        if (!admin) {
            return res.status(404).json({ error: 'Admin not found' });
        }
        return res.status(200).json({ admin: publicAdmin(admin) });
    } catch (error) {
        console.error(error);
        return res.status(400).json({ error: 'Invalid admin id' });
    }
}

export async function updateAdminById(req, res) {
    try {
        const updateData = {};

        if (req.body.username !== undefined) {
            if (typeof req.body.username !== 'string' || !req.body.username.trim()) {
                return res.status(400).json({ error: 'Username cannot be empty' });
            }
            updateData.username = req.body.username.trim();
        }
        if (req.body.password !== undefined) {
            if (typeof req.body.password !== 'string' || req.body.password.length < 8) {
                return res.status(400).json({ error: 'Password must be at least 8 characters' });
            }
            updateData.password = await bcrypt.hash(req.body.password, 10);
        }
        if (req.body.isActive !== undefined) {
            if (typeof req.body.isActive !== 'boolean') {
                return res.status(400).json({ error: 'isActive must be a boolean' });
            }
            updateData.isActive = req.body.isActive;
        }

        const admin = await updateAdmin(req.params.id, updateData);
        if (!admin) {
            return res.status(404).json({ error: 'Admin not found' });
        }
        return res.status(200).json({ admin });
    } catch (error) {
        console.error(error);
        if (error.code === 11000) {
            return res.status(409).json({ error: 'Username already exists' });
        }
        return res.status(400).json({ error: 'Invalid admin data or id' });
    }
}

export async function deleteAdminById(req, res) {
    try {
        const admin = await deleteAdmin(req.params.id);
        if (!admin) {
            return res.status(404).json({ error: 'Admin not found' });
        }
        return res.status(200).json({ message: 'Admin deleted successfully' });
    } catch (error) {
        console.error(error);
        return res.status(400).json({ error: 'Invalid admin id' });
    }
}

