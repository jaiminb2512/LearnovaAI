import jwt from 'jsonwebtoken';
import sendResponse from '../jutils/sendResponse.js';

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return sendResponse(res, 401, "Authorization header missing or invalid");
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            return sendResponse(res, 401, "Token missing");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.error("Auth middleware error:", error);
        sendResponse(res, 500, "Internal Server Error");
    }
};

export default authMiddleware;
