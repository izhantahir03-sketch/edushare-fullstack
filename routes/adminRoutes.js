const express = require("express");
const router = express.Router();
const { getPending, approveNote, deleteNote } = require("../controllers/adminController");

router.get("/pending", getPending);
router.put("/approve/:id", approveNote);
router.delete("/delete/:id", deleteNote);

module.exports = router;