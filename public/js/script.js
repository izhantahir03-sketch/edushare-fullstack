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

  closeSidebar();
}

// Load all notes initially
loadNotes();