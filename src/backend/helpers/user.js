import jwt from 'jsonwebtoken';

const generateToken = (user) => {
    return jwt.sign({
        id: user.id || user._id,
        username: user.username,
        role: user.role || 'user'
    }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Access denied' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(403).json({ error: 'Invalid token' });
    }
}

const authorizeAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

export { generateToken, authenticateToken, authorizeAdmin };