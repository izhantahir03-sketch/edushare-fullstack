const express = require("express");
const router = express.Router();
const { getPending, approveNote, deleteNote } = require("../controllers/adminController");
const { isAdmin } = require("../middleware/authMiddleware");

router.get("/pending", isAdmin, getPending);
router.put("/approve/:id", isAdmin, approveNote);
router.delete("/delete/:id", isAdmin, deleteNote);

module.exports = router;