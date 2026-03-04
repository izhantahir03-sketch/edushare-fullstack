require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const session = require("express-session");

const app = express();

// Session setup
app.use(session({
  secret: "edushare_secret_key",
  resave: false,
  saveUninitialized: true
}));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folders
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// Routes
const notesRoutes = require("./routes/notesRoutes");
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/notes", notesRoutes);
app.use("/api/admin", adminRoutes);

// Serve Pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/upload", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "upload.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

const { isAdmin } = require("./middleware/authMiddleware");

app.get("/admin", isAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, "views", "admin.html"));
});

// Login logic
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin123") {
    req.session.adminLoggedIn = true;
    res.redirect("/admin");
  } else {
    res.send("Invalid Credentials");
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});