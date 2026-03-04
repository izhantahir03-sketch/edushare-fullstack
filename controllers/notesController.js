const db = require("../config/db");

exports.uploadNote = (req, res) => {
  const { title, uploader_name, subject_id } = req.body;
  const filename = req.file.filename;

  const sql = "INSERT INTO notes (title, filename, uploader_name, subject_id) VALUES (?, ?, ?, ?)";
  db.query(sql, [title, filename, uploader_name, subject_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Note uploaded and pending approval" });
  });
};

exports.getApprovedNotes = (req, res) => {
  const subjectId = req.query.subjectId;

  let sql = `
    SELECT notes.*, subjects.subject_name
    FROM notes
    JOIN subjects ON notes.subject_id = subjects.id
    WHERE status='APPROVED'
  `;

  let params = [];

  if (subjectId && subjectId !== "all") {
    sql += " AND notes.subject_id = ?";
    params.push(subjectId);
  }

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};