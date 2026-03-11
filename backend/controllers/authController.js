import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '../generated/prisma/client/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';
import pkg from 'pg';
const { Pool } = pkg;
import sendResponse from '../jutils/sendResponse.js';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export const signup = async (req, res) => {
    try {
        const { email, password, name } = req.body;
        if (!email || !password) {
            return sendResponse(res, 400, "Email and password are required");
        }

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return sendResponse(res, 400, "User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = await prisma.user.create({
            data: { email, password: hashedPassword, name }
        });

        // Generate Token
        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        sendResponse(res, 201, "User created successfully", { token, user: { id: newUser.id, email: newUser.email, name: newUser.name } });
    } catch (error) {
        console.error("Signup error:", error);
        sendResponse(res, 500, "Internal Server Error");
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return sendResponse(res, 400, "Email and password are required");
        }

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return sendResponse(res, 401, "Invalid credentials");
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return sendResponse(res, 401, "Invalid credentials");
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        sendResponse(res, 200, "Login successful", { token, user: { id: user.id, email: user.email, name: user.name } });
    } catch (error) {
        console.error("Login error:", error);
        sendResponse(res, 500, "Internal Server Error");
    }
};
