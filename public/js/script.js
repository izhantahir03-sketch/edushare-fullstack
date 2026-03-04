// Load approved notes (Library)
function loadNotes(subjectId = "all") {
  fetch(`/api/notes?subjectId=${subjectId}`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("notes");
      container.innerHTML = "";

      if(data.length === 0){
        container.innerHTML = "<p>No notes found.</p>";
        return;
      }

      data.forEach(note => {
        container.innerHTML += `
          <div class="col-md-4 mb-4">
            <div class="card shadow">
              <div class="card-body">
                <h5 class="card-title">${note.title}</h5>
                <p>
                  Subject: ${note.subject_name}<br>
                  Uploaded by: ${note.uploader_name}
                </p>
                <a href="/uploads/${note.filename}" target="_blank" class="btn btn-primary btn-sm">
                  View File
                </a>
              </div>
            </div>
          </div>
        `;
      });
    });

 
}

// Load all notes initially
loadNotes();


// Admin Pending
fetch("/api/admin/pending")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("pending");
    if(container){
      data.forEach(note => {
        container.innerHTML += `
          <tr>
            <td>${note.id}</td>
            <td>${note.title}</td>
            <td>${note.uploader_name}</td>
            <td>
              <button onclick="approve(${note.id})" class="btn btn-success btn-sm">Approve</button>
              <button onclick="del(${note.id})" class="btn btn-danger btn-sm">Delete</button>
            </td>
          </tr>
        `;
      });
    }
  });

function approve(id){
  fetch(`/api/admin/approve/${id}`, { method: "PUT" })
    .then(() => location.reload());
}

function del(id){
  fetch(`/api/admin/delete/${id}`, { method: "DELETE" })
    .then(() => location.reload());
}