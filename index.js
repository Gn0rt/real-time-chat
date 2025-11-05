// index.js (Đã Sửa Lỗi Console Log)
const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// 1. Cung cấp file HTML
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// 2. Xử lý kết nối Socket.IO
io.on("connection", (socket) => {
  console.log("🎉 Một người dùng vừa kết nối");

  // Lắng nghe sự kiện 'chat message' từ client
  socket.on("chat message", (data) => {
    // 1. Lấy thời gian hiện tại
    const currentTime = new Date().toLocaleTimeString("vi-VN");

    // **SỬA LỖI IN DỮ LIỆU Ở ĐÂY**
    console.log(`Tin nhắn nhận được từ ${data.user}: ${data.msg}`);
    // **Hoặc bạn có thể in toàn bộ Object bằng dấu phẩy:**
    // console.log("Dữ liệu nhận được:", data);

    // 2. Tạo Object tin nhắn đầy đủ để phát đi
    const messageObject = {
      message: data.msg,
      username: data.user,
      time: currentTime,
    };

    // Đây là log hiển thị tin nhắn đã được xử lý (VẪN ĐÚNG)
    console.log(
      `[${messageObject.time}] ${messageObject.username}: ${messageObject.message}`
    );

    // Phát tin nhắn này đến TẤT CẢ các client khác
    io.emit("chat message", messageObject);
  });

  // Xử lý khi người dùng ngắt kết nối
  socket.on("disconnect", () => {
    console.log("😢 Một người dùng vừa ngắt kết nối");
  });
});

// 3. Khởi động Server
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server đang chạy trên http://localhost:${PORT}`);
});
