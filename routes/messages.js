const Message = require('../models/messages');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // Join room
    socket.on('join_room', async (room) => {
      socket.join(room);
      console.log(`User ${socket.id} joined room ${room}`);

      // Send previous messages to this user
      const previousMessages = await Message.find({ room }).sort({ timestamp: 1 });
      previousMessages.forEach(msg => socket.emit('receive_message', msg));
    });

    // Send message
    socket.on('send_message', async (data) => {
      const msg = new Message(data);
      await msg.save();

      // Broadcast to all users in room
      io.to(data.room).emit('receive_message', data);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};
