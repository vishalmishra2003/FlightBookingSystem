require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const route = require('./Route/route');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: "*",//process.env.FRONTEND_URL,
    credentials: true
}));
app.use(cookieParser());

// Routes
app.use("/api", route);

// Database Connection
mongoose.connect(process.env.DB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("✅ DB Connected Successfully"))
    .catch((err) => console.error("❌ DB Connection Failed:", err));

// Start Server
app.listen(process.env.PORT, () => {
    console.log(`🚀 Server is running on port ${process.env.PORT}`);
});