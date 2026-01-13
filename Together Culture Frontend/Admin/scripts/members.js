
document.querySelector('.search-button').addEventListener('click', () => {
  const query = document.querySelector('.search-input').value;
  alert(`You searched for: ${query}`);
});

var allmembers = [];

// Function to Render Table
function renderTable(members) {
  const tableBody = document.getElementById('membersTableBody');
  tableBody.innerHTML = ''; // Clear existing rows
  try {
    if (members.length) {
      members.forEach(member => {
        const deactivated = member.deactivate;
        const buttonClass = deactivated ? "disabled-link" : "action-btn edit-btn";
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.membership}</td>
            <td>${member.interest}</td>
            <td>
              <button class="${buttonClass}" data-request='${JSON.stringify(member)}' onclick="openEditModal(this)" ${deactivated ? "disabled" : ""}>
              ${deactivated ? "Deactivated" : '<i class="bi bi-pencil"></i>'}</button>

               ${deactivated ? `
            <button class="action-btn restore-btn" data-request='${JSON.stringify(member)}' 
                onclick="restoreMember(this)">
                Restore
            </button>
             ` : ""}
              <button class="action-btn delete-btn" data-request='${JSON.stringify(member)}' onclick="deleteMember(this)"><i class="bi bi-trash"></i></button>
            </td>
          `;
        tableBody.appendChild(row);
      });
    } else {
      const row = document.createElement('tr');
      row.innerHTML = `
            <td></td>
            <td>No active members at this time.</td>
            <td></td>
            <td></td>
          `;
      tableBody.appendChild(row);
    }
  } catch (error) {

  }
}

document.getElementById("interestfilter").addEventListener("change", function () {
  console.log("Selected value:", this.value);
  if (this.value) {
    const filteredMemberInterests = allmembers.filter(x => x.interest === this.value);
    renderTable(filteredMemberInterests);
  } else {
    renderTable(allmembers);
  }
});


async function getAllMembers() {
  try {
    const response = await fetch(`${globalVariables.apiUrl}member/all`, {
      method: "GET",
    });
    const result = await response.json();
    if (result.success) {
      const members = result.data;
      renderTable(members);
      allmembers = members;
    } else {
      renderTable([]);
      allmembers = [];
    }
  } catch (error) {

  }
}

//Fetch new member request
async function renderMemeberRequestTable() {
  const tableBody = document.getElementById('newmembersTableBody');
  tableBody.innerHTML = ''; // Clear existing rows
  const response = await fetch(`${globalVariables.apiUrl}member/all-request`, {
    method: "GET"
  })
  const result = await response.json();
  if (result.success) {
    const allRequest = result.data;
    if (allRequest.length) {
      allRequest.forEach(req => {
        const row = document.createElement('tr');
        row.innerHTML = `
              <td>${req.name}</td>
              <td>${req.membership}</td>
              <td>${req.interest}</td>
              <td>
                <button class="btn-custom" data-request='${JSON.stringify(req)}' onclick="acceptRequest(this)">
                <span class="btn-text">Accept Request</span>
                <span class="spinner"></span></button>
                </button>
              </td>
            `;
        tableBody.appendChild(row);
      });
    } else {
      document.getElementById("memberrequestdiv").style.display = 'flex';
    }
  }
}

async function removeRequest(id, email) {
  try {
    const response = await fetch(`${globalVariables.apiUrl}member/remove`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id, email })
    });
    const result = await response.json();
    if (result.success) {
      return true;
    }
    return false
  } catch (error) {
    return false;
  }
}

//Accept Member Request Function
async function acceptRequest(button) {
  const btn = button;
  try {
    const requestData = JSON.parse(button.getAttribute("data-request"));
    if (requestData) {
      btn.classList.add("loading");
      btn.disabled = true;
      const id = requestData.userId;
      const interest = requestData.interest;
      const membership = requestData.membership;
      const email = requestData.email;
      const response = await fetch(`${globalVariables.apiUrl}user/update`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id, interest, membership })
      });
      const result = await response.json();
      if (result.success) {
        const res = await removeRequest(requestData.id, email);
        if (res) {
          setTimeout(async () => {
            await renderMemeberRequestTable();
            await getAllMembers();
            button.classList.remove("loading");
            button.disabled = false;
            await showDialog(`${requestData.name} is now a ${membership}`, 'Dismiss');
          }, 3000);
        } else {
          setTimeout(async () => {
            button.classList.remove("loading");
            button.disabled = false;
            await showDialog('Failed to delete user request.', '', 'Dismiss');
          }, 3000)
        }
      } else {
        setTimeout(async () => {
          button.classList.remove("loading");
          button.disabled = false;
          await showDialog(result.message, '', 'Dismiss');
        }, 3000)
      }
    } else {
      await showDialog('User request data could not be retrieved', '', 'Dismiss');
    }
  } catch (error) {
    button.classList.remove("loading");
    button.disabled = false;
    await showDialog(error.message, '', 'Dismiss');
  }
}

function getDetectMembershipType(typecode) {
  if (typecode === stringStore.Keyaccesskey) {
    return stringStore.keyaccess;
  } else if (typecode === stringStore.Communitykey) {
    return stringStore.Community;
  } else if (typecode === stringStore.Creativekey) {
    return stringStore.Creative
  } else {
    return stringStore.nullType;
  }
}

// Edit Profile Functionality
function editProfile(id) {
  const member = membersData.find(m => m.id === id);
  if (member) {
    const newName = prompt('Edit Name:', member.name);
    const newMembershipType = prompt('Edit Membership Type:', member.membershipType);
    const newInterest = prompt('Edit Interest:', member.interest);

    if (newName && newMembershipType && newInterest) {
      member.name = newName;
      member.membershipType = newMembershipType;
      member.interest = newInterest;
      renderTable(); // Re-render the table
    }
  }
}

// Delete Member Functionality
async function deleteMember(button) {
  const btn = button;
  try {
    const requestData = JSON.parse(btn.getAttribute("data-request"));
    if (requestData) {
      const id = requestData.id;
      const confirm = await showDialog('This action is irreversible. Do you want to proceed with deleting this member?', 'Proceed', 'Cancel');
      if (confirm) {
        const response = await fetch(`${globalVariables.apiUrl}user/remove`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ id })
        });

        const result = await response.json();
        if (result.success) {
          setTimeout(async () => {
            await showDialog(result.message, 'Dismiss');
            await renderTable();
          }, 1000)
        } else {
          await showDialog(result.message, '', 'Dismiss');
        }
      }
    } else {
      await showDialog('Member data could not be retrieved', '', 'Try Again');
    }
  } catch (error) {
    await showDialog(error.message, '', 'Dismiss');
  }

}

function openModal() {
  const eventModal = document.getElementById("eventModal");
  eventModal.style.display = "block";
}

async function openEditModal(button) {
  const interestDiv = document.getElementById("interest");
  const membershipDiv = document.getElementById("membership");
  const memberName = document.getElementById("membername");
  const btnDiv = document.getElementById("modalbtnDiv");
  const btn = button;
  const requestData = JSON.parse(btn.getAttribute("data-request"));
  if (requestData) {
    btnDiv.innerHTML = `
    <button id="btnmemmodal" class="btn-custom cw-100 ctext-center" data-request='${JSON.stringify(requestData)}' onclick="updateMember(this)">
      <span class="btn-text">Update member</span>
      <span class="spinner"></span>
    </button>
    `;
    memberName.textContent = requestData.name;
    interestDiv.value = requestData.interest;
    membershipDiv.value = checkMemberType(requestData.membership);
    const eventModal = document.getElementById("editModal");
    eventModal.style.display = "block";
  } else {
    await showDialog('Member data could not be retrieved', '', 'Try Again');
  }

}

function checkMemberType(type) {
  if (type === 'Community Member')
    return 'community';
  else if (type === 'Key Access Member')
    return 'keyaccess';
  else if (type === 'Creative Workspace Member')
    return 'creative';
}
// Close Modal
function closeModal() {
  const eventModal = document.getElementById("eventModal");
  eventModal.style.display = "none";
}


function closeEditModal() {
  const eventModal = document.getElementById("editModal");
  eventModal.style.display = "none";
}

async function updateMember(button) {
  const btn = button;
  const requestData = JSON.parse(btn.getAttribute("data-request"));
  const interestDiv = document.getElementById("interest").value;
  const membershipDiv = document.getElementById("membership").value;
  try {
    if (interestDiv && membershipDiv) {
      if (requestData) {
        const id = requestData.id;
        const interest = interestDiv;
        const membership = getMembership(membershipDiv);
        btn.classList.add("loading");
        btn.disabled = true;
        const response = await fetch(`${globalVariables.apiUrl}user/update`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ id, interest, membership })
        })

        const result = await response.json();
        if (result.success) {
          await getAllMembers();
          setTimeout(async () => {
            button.classList.remove("loading");
            button.disabled = false;
            await showDialog('Member updated successfully', 'Dismiss',);
            closeEditModal();
          }, 3000)
        } else {
          setTimeout(async () => {
            button.classList.remove("loading");
            button.disabled = false;
            await showDialog('Error occured while updating member data', '', 'Try Again');
          }, 3000)
        }
      } else {
        await showDialog('Member data could not be retrieved', '', 'Try Again');
      }
    } else {
      await showDialog('Member and interest must not be empty', '', 'Try Again');
    }
  } catch (error) {
    button.classList.remove("loading");
    button.disabled = false;
    await showDialog('Error occured while updating member data', '', 'Try Again');
  }
}

async function restoreMember(button) {
  const btn = button;
  const requestData = JSON.parse(btn.getAttribute("data-request"));
  try {
    const confirm = await showDialog("You're about to restore this member. Please confirm your action", 'Proceed', 'Dismiss');
    if (confirm) {
      if (requestData) {
        const id = requestData.id;
        btn.classList.add("loading");
        btn.disabled = true;
        const response = await fetch(`${globalVariables.apiUrl}member/restore/${id}`, {
          method: "PATCH"
        });
        const result = await response.json();
        if (result.success) {
          await getAllMembers();
          setTimeout(async () => {
            button.classList.remove("loading");
            button.disabled = false;
            await showDialog(result.message, 'Dismiss');
          }, 3000);
        } else {
          setTimeout(async () => {
            button.classList.remove("loading");
            button.disabled = false;
            await showDialog('Member restored successfully', 'Dismiss');
          }, 3000);
        }
      } else {
        await showDialog('Member data could not be retrieved', '', 'Try Again');
      }
    }
  } catch (error) {
    button.classList.remove("loading");
    button.disabled = false;
    await showDialog("An error occurred while restoring the member's activity.", '', 'Try Again');
  }
}


function getMembership(params) {
  return memberBenefits.find(x => x.key === params).memebership;
}

async function deactivateMember(member) {
  try {
    const id = member.id;
    const response = await fetch(`${globalVariables.apiUrl}member/deactivate/${id}`, {
      method: "PATCH"
    });
    const result = await response.json();
    if (result.success) {
      setTimeout(async () => {
        await getAllMembers();
        await showDialog(result.message, 'Dismiss');
      }, 3000);
    } else {
      await showDialog(result.message, '', 'Dismiss');
    }
  } catch (error) {
    await showDialog(error.message, '', 'Dismiss');
  }
}

async function toggleUserStatus(toggle) {
  const btn = document.getElementById("btnmemmodal");
  const requestData = JSON.parse(btn.getAttribute("data-request"));
  if (toggle.checked) {
    const confirm = await showDialog('Deactivating this member will restrict their access to certain features. Are you sure you want to proceed?', 'Proceed', 'Cancel');
    if (confirm) {
      btn.disabled = true;
      btn.classList.add("disabled-link");
      await deactivateMember(requestData);
    } else {
      toggle.checked = false;
    }

  } else {
    btn.disabled = false;
    btn.classList.remove("disabled-link");
  }
}


// Initial Table Render
getAllMembers();

//Initial Table For Member Request
renderMemeberRequestTable();


//TRASH CODES
/* const member = allMemberRequest.find(m => m.id === id);
  if (member) {
    member.request = stringStore.accepted;
    const tmpUsers = JSON.parse(localStorage.getItem(stringStore.userkey)) || [];
    const filteredUsers = tmpUsers.filter(x => x.id !== id);
    filteredUsers.push(member);
    localStorage.removeItem(stringStore.userkey);
    localStorage.setItem(stringStore.userkey, JSON.stringify(filteredUsers));
    const filteredRequest = allMemberRequest.filter(x => x.id !== id);
    membersData.push({ id: member.id, name: member.name, membershipType: member.membership, interest: member.interest })
    renderTable();
    alert(`${member.name} is now a ${getDetectMembershipType(member.membership)}`);
    if (filteredRequest.length) {
      localStorage.setItem(stringStore.requestkey, JSON.stringify(filteredRequest));
      renderMemeberRequestTable();
    } else {
      localStorage.removeItem(stringStore.requestkey);
      allMemberRequest = [];
      renderMemeberRequestTable();
      closeModal();
    }
  } */