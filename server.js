const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

// Static files serve karo (HTML page)
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // files yahan save hongi
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// File type filter (sirf image aur video allow karo)
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "video/mp4", "video/mkv"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only images and videos allowed!"), false);
  }
};

const upload = multer({ storage, fileFilter });

// Route: Student form submit
app.post(
  "/register",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  (req, res) => {
    const { name, rollNo, course, email } = req.body;
    const photo = req.files["photo"] ? req.files["photo"][0].filename : "None";
    const video = req.files["video"] ? req.files["video"][0].filename : "None";

    console.log("✅ New Student Registered:");
    console.log(`   Name: ${name}`);
    console.log(`   Roll No: ${rollNo}`);
    console.log(`   Course: ${course}`);
    console.log(`   Email: ${email}`);
    console.log(`   Photo: ${photo}`);
    console.log(`   Video: ${video}`);

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Registration Success</title>
        <style>
          body { font-family: 'Segoe UI', sans-serif; background: #f0f4ff; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
          .card { background: white; padding: 40px; border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,0.1); width: 420px; text-align: center; }
          h2 { color: #2ecc71; margin-bottom: 20px; }
          p { margin: 8px 0; color: #444; text-align: left; }
          b { color: #3b5bdb; }
          a { display: inline-block; margin-top: 20px; padding: 10px 24px; background: #3b5bdb; color: white; border-radius: 8px; text-decoration: none; font-weight: bold; }
          a:hover { background: #2f4ac7; }
        </style>
      </head>
      <body>
        <div class="card">
          <h2>✅ Registration Successful!</h2>
          <p><b>Name:</b> ${name}</p>
          <p><b>Roll No:</b> ${rollNo}</p>
          <p><b>Course:</b> ${course}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Photo:</b> ${photo}</p>
          <p><b>Video:</b> ${video}</p>
          <a href="/">← Go Back</a>
        </div>
      </body>
      </html>
    `);
  }
);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
