const jwt = require('jsonwebtoken');

const optionalAuthMiddleware = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        req.user = null;
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        // If token is invalid, treat as guest or error? 
        // Usually if they send a bad token, it's better to tell them than silently fail to guest.
        // But for "Optional", maybe silent fail is safer? 
        // Let's return 401 if token exists but is invalid (security best practice),
        // but allow missing token.
        console.error("Optional Auth Token Error:", error.message);
        res.status(401).json({ error: 'Token is not valid' });
    }
};

module.exports = optionalAuthMiddleware;
