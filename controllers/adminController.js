const db = require("../config/db");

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
  db.query("DELETE FROM notes WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted" });
  });
};