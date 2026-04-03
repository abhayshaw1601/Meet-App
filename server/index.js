const express = require('express');
const bodyParser = require('body-parser');
const {Server} = require('socket.io');

const io = new Server();
const app = express();

app.use(bodyParser.json());

const emailToSocketIdMap = new Map();

io.on ('connection',(socket)=>{
    socket.on("join-room", (data)=>{
        const {email, roomId} = data;
        console.log('User',email,'joined room',roomId);
        emailToSocketIdMap.set(email,socket.id);
        socket.join(roomId);
        socket.broadcast.to(roomId).emit('user-joined', {email, socketId: socket.id});
        
    })
})

app.listen(8000,()=> console.log('Server is running on port 8000'));
io.listen(8001,()=> console.log('Socket.io server is running on port 8001'));