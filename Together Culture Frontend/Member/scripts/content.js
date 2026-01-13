


function displayVideoContents() {
  const tableBody = document.getElementById('videoTableBody');
  tableBody.innerHTML = ''; // Clear existing rows

  videoContents.forEach(video => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${video.name}</td>
        <td class="icon-div">
          <button><i class="bi bi-play-circle"></i></button>
        </td>
      `;
    tableBody.appendChild(row);
  });
}

function displayDocumentConetents() {
  const tableBody = document.getElementById('documentTableBody');
  tableBody.innerHTML = ''; // Clear existing rows

  docContents.forEach(doc => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${doc.name}</td>
        <td class="icon-div">
          <button><i class="bi bi-download"></i></button>
        </td>
      `;
    tableBody.appendChild(row);
  });
}

displayVideoContents();
displayDocumentConetents();