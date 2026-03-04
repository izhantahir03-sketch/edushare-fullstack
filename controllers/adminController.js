const db = require("../config/db");
const fs = require("fs");
const path = require("path");

exports.getPending = (req, res) => {
  db.query("SELECT * FROM notes WHERE status='PENDING'", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.approveNote = (req, res) => {
  db.query("UPDATE notes SET status='APPROVED' WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Approved" });
  });
};

exports.deleteNote = (req, res) => {
  const noteId = req.params.id;

  // First get filename
  db.query("SELECT filename FROM notes WHERE id=?", [noteId], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Note not found" });
    }

    const filePath = path.join(__dirname, "..", "uploads", result[0].filename);

    // Delete file from folder
    fs.unlink(filePath, (err) => {
      if (err) console.log("File not found or already deleted");

      // Delete from database
      db.query("DELETE FROM notes WHERE id=?", [noteId], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Note and file deleted successfully" });
      });
    });
  });
};