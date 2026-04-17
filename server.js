const express = require("express");
const multer = require("multer");
const app = express();

// Cấu hình nơi lưu và tên file
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage: storage });

// Giao diện Form
app.get("/", (req, res) => {
    res.send(`
        <h2>Upload File (Single & Multiple)</h2>
        <form action="/upload-multiple" method="post" enctype="multipart/form-data">
            <input type="file" name="many-files" multiple />
            <button type="submit">Upload</button>
        </form>
    `);
});

// Xử lý upload nhiều file (tối đa 17 file)
app.post("/upload-multiple", upload.array("many-files", 17), (req, res) => {
    res.send("Upload thành công! Kiểm tra thư mục 'uploads' trong vs code đi ông zà.");
});

app.listen(8017, () => {
    console.log("Server đang chạy tại http://localhost:8017");
});