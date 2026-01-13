
document.querySelector('.search-button').addEventListener('click', () => {
  const query = document.querySelector('.search-input').value;
  alert(`You searched for: ${query}`);
});

// Function to Render Table
function renderTable(modules) {
  const tableBody = document.getElementById('contentTableBody');
  tableBody.innerHTML = ''; // Clear existing rows
// <button class="action-btn edit-btn" onclick="editProfile(${module.id})"><i class="bi bi-pencil"></i></button>
  if (modules.length) {
    modules.forEach(module => {
      const row = document.createElement('tr');
      row.innerHTML = `
          <td>${module.id}</td>
          <td>${module.module_name}</td>
          <td>${getFormatDate(module.createdAt)}</td>
           <td>${module.module_interest}</td>
          <td>
            <button class="action-btn delete-btn" data-request='${JSON.stringify(module)}' onclick="deleteModule(this)">
            <span class="btn-text"><i class="bi bi-trash"></i></span>
              <span class="spinner"></span>
            </button>
          </td>
        `;
      tableBody.appendChild(row);
    });
  } else {
    const row = document.createElement('tr');
    row.innerHTML = `
          <td></td>
          <td>No active modules at the moment.</td>
          <td></td>
          <td></td>
        `;
    tableBody.appendChild(row);
  }

}

function getFormatDate(date){
  return new Date(date).toDateString();
}

// Edit Profile Functionality
function editProfile(id) {
  const module = contentModules.find(m => m.id === id);
  if (module) {
    const newName = prompt('Edit Name:', module.nameofmodule);

    if (newName) {
      module.nameofmodule = newName;
      renderTable(); // Re-render the table
    }
  }
}

// Delete Member Functionality
async function deleteModule(button) {
  const btn = button;
  try {
      const confirm = await showDialog('Are you sure you want to delete this module?', 'Proceed', 'Cancel');
      if (confirm) {
          const requestData = JSON.parse(btn.getAttribute("data-request"));
          if (requestData) {
              btn.classList.add("loading");
              btn.disabled = true;
              const id = requestData.id;
              const deleteResponse = await fetch(`${globalVariables.apiUrl}content/remove/${id}`, {
                  method: "DELETE",
              });

              const deleteResult = await deleteResponse.json();
              if (deleteResult.success) {
                  setTimeout(async () => {
                    getAllModules();
                      btn.classList.remove("loading");
                      btn.disabled = false;
                      await showDialog(deleteResult.message, 'Dismiss')
                  }, 3000)
              } else {
                  setTimeout(async () => {
                      btn.classList.remove("loading");
                      btn.disabled = false;
                      await showDialog('An error occurred while deleting module. Please try again later.', '', 'Dismiss');
                  }, 3000)
              }
          } else {
              await showDialog('Event data could not be retrieved', '', 'Try Again');
          }
      }
  } catch (error) {
    await showDialog(error.message, '', 'Dismiss')
  }
}

function openModal() {
  const eventModal = document.getElementById("modModal");
  eventModal.style.display = "block";
}


// Close Modal
function closeModal() {
  const eventModal = document.getElementById("modModal");
  eventModal.style.display = "none";
}

async function getAllModules() {
  try {
    const response = await fetch(`${globalVariables.apiUrl}content/all`, {
      method: "GET",
    });
    const result = await response.json();
    if (result.success) {
      renderTable(result.data);
    } else {

    }
  } catch (error) {

  }
}


document.getElementById("modForm").addEventListener("submit", async function (event) {
  event.preventDefault();
  const btn = this;
  // Clear Previous Errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  let isValid = true;
  const modName = document.getElementById("modName").value.trim();
  const modImage = document.getElementById("modImage").files[0];
  const modDate = document.getElementById("modDate").value;
  const interest = document.getElementById("modinterest").value;
  const today = new Date().toISOString().split("T")[0];

  // module Name Validation
  if (modName === "") {
    document.getElementById("modNameError").textContent = "Event Name is required.";
    isValid = false;
  }

  // module Image Validation
  if (!modImage) {
    document.getElementById("modImageError").textContent = "Please upload an event image.";
    isValid = false;
  }

  // module Date Validation (Must be future date)
  if (modDate === "") {
    document.getElementById("modDateError").textContent = "Event Date is required.";
    isValid = false;
  } else if (modDate < today) {
    document.getElementById("modDateError").textContent = "Event date must be in the future.";
    isValid = false;
  }

  // Interest Validation
  if (interest === "") {
    document.getElementById("interestError").textContent = "Please select an interest.";
    isValid = false;
  }


  if (isValid) {
    try {
      btn.classList.add("loading");
      btn.disabled = true;
      let formData = new FormData();
      formData.append('image', modImage);
      const module_name = modName;
      const module_interest = interest;
      const imageUploadResponse = await fetch(`${globalVariables.apiUrl}upload`, {
        method: "POST",
        body: formData
      })
      const uploadResult = await imageUploadResponse.json();
      if (uploadResult.success) {
        const module_image = uploadResult.url;
        console.log('url', module_image);
        const createContentResponse = await fetch(`${globalVariables.apiUrl}content/create`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ module_name, module_image, module_interest })
        });
        const contentResult = await createContentResponse.json();
        if (contentResult.success) {
          setTimeout(async () => {
            getAllModules();
            this.reset();
            btn.classList.remove("loading");
            btn.disabled = false;
            await showDialog(contentResult.message, 'Dismiss');
            closeModal();
          }, 3000);
        } else {
          await showDialog('An error occurred while creating the module. Please try again later.', '', 'Dismiss');
        }
      } else {
        await showDialog('An error occurred while uploading the image. Please try again later.', '', 'Dismiss');
      }

    } catch (error) {
      await showDialog(error.message, '', 'Dismiss');
    }
  }
});


// Initial Table Render
//renderTable();
getAllModules();