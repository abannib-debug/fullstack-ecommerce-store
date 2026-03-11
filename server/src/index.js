const express = require ('express');
const cors = require ('cors');
require ('dotenv').config ();
const { prisma } = require('./db/prismaClient');

// Validate required environment variables
if (!process.env.JWT_SECRET) {
    console.error('ERROR: JWT_SECRET environment variable is not set');
    process.exit(1);
}

const authRoutes = require ('./Routes/auth');
const userRoutes = require ('./Routes/user');
const productRoutes = require('./Routes/product');
const categoryRoutes = require('./Routes/category');


const app = express ();
app.use (cors ());
app.use (express.json ());


app.use ('/auth', authRoutes);
app.use ('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);


app.get ('/health', (req, res) => {
    res.json ({ message: 'Welcome to the API' });
});

app.listen (5000, () => {
    console.log ('Server is running on port 5000');
});




// Handle unhandled promise rejections
process.on("unhandledRejection", async (reason, promise) => {
    console.error("Unhandled Rejection at:", promise, "reason:", reason);
    await prisma.$disconnect();
    process.exit(1);
});

// Handle uncaught exceptions
process.on("uncaughtException", async (err) => {
    console.error("Uncaught Exception:", err);
    await prisma.$disconnect();
    process.exit(1);
});

// Handle SIGTERM signal to gracefully shut down the server
process.on("SIGTERM", async () => {
    console.log("SIGTERM received, shutting down gracefully");
    await prisma.$disconnect();+
    process.exit(0);
});
