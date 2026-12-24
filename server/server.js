const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const equipmentRoutes = require("./routes/equipmentRoutes");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});
app.set("io", io);
app.use("/api/auth", authRoutes);

app.use("/api/equipment", authMiddleware, equipmentRoutes);

app.get('/', (req, res)=> {
    res.send('Server is running');
});

io.on('connection', (socket) => {
    console.log("client connected:", socket.id);

    socket.on('disconnect',()=> {
        console.log("client disconnected:",socket.id);
    });
});

//Database connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() =>{
    console.log("MONGODB connected successfully");

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) =>{
    console.error("MONGO connection failed:", error.message);
});
