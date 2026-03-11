import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from './generated/prisma/client/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';
import pkg from 'pg';
const { Pool } = pkg;

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Prisma Client Initialization (Prisma 7 requires an adapter for Node.js)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// Routes
app.get('/', (req, res) => {
    res.send('LearnovaAI Backend is running with Prisma 7!');
});

// Test route for database
app.get('/db-test', async (req, res) => {
    try {
        // Attempt to connect and check database
        await prisma.$connect();
        res.json({ status: "Database connection successful!" });
    } catch (error) {
        console.error("Database connection error:", error);
        res.status(500).json({ error: "Database connection failed", message: error.message });
    }
});


app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
