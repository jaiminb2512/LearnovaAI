import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import prisma from './db.js';
import sendResponse from './jutils/sendResponse.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    sendResponse(res, 200, 'LearnovaAI Backend is running....');
});

// Test route for database
app.get('/db-test', async (req, res) => {
    try {
        // Attempt to connect and check database
        await prisma.$connect();
        sendResponse(res, 200, "Database connection successful!");
    } catch (error) {
        console.error("Database connection error:", error);
        sendResponse(res, 500, "Database connection failed", { error: error.message });
    }
});


// Database connection and Server Start
const startServer = async () => {
    try {
        await prisma.$connect();
        console.log('✅ Database connected successfully');
        app.listen(port, () => {
            console.log(`🚀 Server is running on port: ${port}`);
            console.log(`🌐 http://localhost:${port}`);
        });
    } catch (error) {
        console.error('❌ Database connection failed:', error);
        process.exit(1);
    }
};

startServer();
