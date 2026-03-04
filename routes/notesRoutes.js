const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { uploadNote, getApprovedNotes } = require("../controllers/notesController");

router.post("/upload", upload.single("file"), uploadNote);
router.get("/", getApprovedNotes);

module.exports = router;