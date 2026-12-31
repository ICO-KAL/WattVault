import { createUser, updateUser, deleteUser, getUserByName } from '../models/user.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../helpers/user.js';


export async function registerUser(req, res) {
    try {
        const { username, password , email } = req.body;
        if (!username || !password || !email) {
            return res.status(400).json({ error: 'Username, password and email are required' });
        }
        const hashedPassword = bcrypt.hashSync(password, 10);
        const user = await createUser({ username, password: hashedPassword, email });
        const token = generateToken(user);
       
        if(!token){
            return res.status(500).json({ error: 'Failed to generate token' });
        }
        if(!user){
            return res.status(500).json({ error: 'Failed to create user' });
        }

        res.status(201).json({ user, token });
    } catch (err) {
        res.status(500).json({ error: err.message });
        console.error(err);
    }
}

export async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        const user = await getUserByName(email);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        const token = generateToken(user);
        if(!token){
            return res.status(500).json({ error: 'Failed to generate token' });
        }
        res.status(200).json({ user, token });
    } catch (err) {
        res.status(500).json({ error: err.message });
        console.error(err);
    }
}