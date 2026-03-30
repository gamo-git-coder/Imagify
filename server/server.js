import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'
import dns from 'dns';
dns.setServers(["8.8.8.8","1.1.1.1"]);

const PORT = process.env.PORT || 4000
const app = express()

app.use(express.json())
app.use(cors())

// Routes
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)
app.get('/', (req, res) => res.send('API Working fine'))

// Start server first
app.listen(PORT, () => {
    console.log('-----------------------------------------');
    console.log(`🚀 Server started on http://localhost:${PORT}`);
    console.log('-----------------------------------------');
});

// Connect to Database separately
const initializeDB = async () => {
    try {
        await connectDB();
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        console.log('👉 Hint: Check your internet connection or MongoDB URI in .env');
    }
}
initializeDB();

// Global Error Handlers for process stability
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception thrown:', err);
});