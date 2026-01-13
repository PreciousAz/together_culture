

document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
});

var allmembersData = [];

function setProgress(elementId, percent) {
    const progressBar = document.getElementById(elementId);
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;
    const progressText = progressBar.querySelector('.progress-text');

    const degrees = (percent / 100) * 360;
    progressBar.style.background = `conic-gradient(#A2B5CC ${degrees}deg, #e0e0e0 ${degrees}deg)`;
    progressText.textContent = `${percent}`;
}

function setAllProgress(data) {
    try {
        setProgress('progress1', data.filter(x => x.membership.includes('Community Member')).length);
        setProgress('progress2', data.filter(x => x.membership.includes('Key Access Member')).length);
        setProgress('progress3', data.filter(x => x.membership.includes('Creative Workspace Member')).length);
    } catch (error) {

    }
}

function renderBarChart() {
    const chart = document.getElementById('barChart');
    chart.innerHTML = ''; // Clear previous chart

    barData.forEach(value => {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = `${value}%`; // Set height based on percentage

        const barLabel = document.createElement('span');
        barLabel.textContent = `${value}%`;

        bar.appendChild(barLabel);
        chart.appendChild(bar);
    });
}

// Function to generate random data for each event
function generateRandomData() {
    barData = Array.from({ length: 3 }, () => Math.floor(Math.random() * 101)); // Random values from 0% to 100%
    renderBarChart();
}

function updateNumberOfMembers(num) {
    const membersdiv = document.getElementById("membernum");
    membersdiv.innerText = `${num}`
}

function UpdateEventNumber(num) {
    const eventnumDiv = document.getElementById("eventnum");
    eventnumDiv.innerText = `${num}`
}

function UpdateModuleNumber(num) {
    const modulenumDiv = document.getElementById("modulenum");
    modulenumDiv.innerText = `${num}`
}

function UpdateNumberOfUsers(num) {
    const usernum = document.getElementById("usernum");
    usernum.innerText = `${num}`;
}

function UpdateAllAccountNumber(num) {
    const allaccountnum = document.getElementById("allaccountnum");
    allaccountnum.innerText = `${num}`;
}

function renderTable(membersdata) {
    const tableBody = document.getElementById('membersTableBody');
    tableBody.innerHTML = ''; // Clear existing rows

    if (membersdata.length) {
        membersdata.forEach(member => {
            const deactivated = member.deactivate;
            const buttonClass = deactivated ? "disabled-link" : "action-btn edit-btn";
            const row = document.createElement('tr');
            row.innerHTML = `
              <td>${member.name}</td>
              <td>${member.membership}</td>
              <td>${member.interest}</td>
              <td>
                <button class="${buttonClass}" data-request='${JSON.stringify(member)}' onclick="openEditModal(this)" ${deactivated ? "disabled" : ""}>${deactivated ? "Deactivated" : "Manage"}</button>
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

}

function updateNumberDivs(type) {
    const mainDiv = document.getElementById("mainDiv")
    let filteredMembers = [];

    document.getElementById("memberDivhome").style.display = 'block';
    const headerName = document.getElementById("catmemeber");
    if (type === 'community') {
        headerName.innerText = 'Community Members';
        filteredMembers = allmembersData.filter(x => x.membership.includes('Community'));
        renderTable(filteredMembers);
    } else if (type === 'keyaccess') {
        headerName.innerText = 'Key Access Members';
        filteredMembers = allmembersData.filter(x => x.membership.includes('Key'));
        renderTable(filteredMembers);
    } else if (type === 'creative') {
        headerName.innerText = 'Creative Workspace Members';
        filteredMembers = allmembersData.filter(x => x.membership.includes('Creative'));
        renderTable(filteredMembers);
    }
    mainDiv.scrollTo({ top: mainDiv.scrollHeight, behavior: 'smooth' });
}

async function getAllMembers() {
    try {
        const response = await fetch(`${globalVariables.apiUrl}member/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            allmembersData = result.data;
            updateNumberOfMembers(result.data.length);
            setAllProgress(result.data);
        } else {
            updateNumberOfMembers(0);
            setAllProgress([]);
        }
    } catch (error) {
        updateNumberOfMembers(0);
        setAllProgress([]);
    }
}

async function getAllUsers() {
    try {
        const response = await fetch(`${globalVariables.apiUrl}user/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            UpdateNumberOfUsers(result.data.length);
        } else {
            UpdateNumberOfUsers(0);
        }
    } catch (error) {
        UpdateNumberOfUsers(0);
    }
}

async function getAllAccounts() {
    try {
        const response = await fetch(`${globalVariables.apiUrl}member/all-request`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            UpdateAllAccountNumber(result.data.length);
        } else {
            UpdateAllAccountNumber(0);
        }
    } catch (error) {
        UpdateAllAccountNumber(0);
    }
}


async function getAllEvents() {
    try {
        const response = await fetch(`${globalVariables.apiUrl}event/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            UpdateEventNumber(result.data.length);
        } else {
            UpdateEventNumber(0);
        }
    } catch (error) {
        UpdateEventNumber(0);
    }
}

async function getAllModules() {
    try {
        const response = await fetch(`${globalVariables.apiUrl}content/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            UpdateModuleNumber(result.data.length);
        } else {
            UpdateModuleNumber(0)
        }
    } catch (error) {
        UpdateModuleNumber(0)
    }
}

async function openEditModal(button) {
    const interestDiv = document.getElementById("interest");
    const membershipDiv = document.getElementById("membership");
    const btnDiv = document.getElementById("modalbtnDiv");
    const memberName = document.getElementById("membername");
    const btn = button;
    const requestData = JSON.parse(btn.getAttribute("data-request"));

    if (requestData) {
        btnDiv.innerHTML = `
        <button id="btnmemmodal" class="btn-custom cw-100 ctext-center delete-btn" data-request='${JSON.stringify(requestData)}'  onclick="deleteMember(this)">
          <span class="btn-text"><i class="bi bi-trash"></i>
            Delete Member</span>
          <span class="spinner"></span></button>
        </button>
        <button id="btnmemmodal" class="btn-custom cw-100 ctext-center" data-request='${JSON.stringify(requestData)}' onclick="updateMember(this)">
          <span class="btn-text">Update member</span>
          <span class="spinner"></span></button>
        </button>
        `;
        console.log('req', requestData);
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

function closeEditModal() {
    const eventModal = document.getElementById("editModal");
    eventModal.style.display = "none";
}

function getMembership(params) {
    return memberBenefits.find(x => x.key === params).memebership;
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

async function deactivateMember(member) {
    try {
        const id = member.id;
        const response = await fetch(`${globalVariables.apiUrl}member/deactivate/${id}`, {
            method: "PATCH"
        });
        const result = await response.json();
        if (result.success) {
            setTimeout(async () => {
                await showDialog(result.message, 'Dismiss');
                window.location.reload();
            }, 3000);
        } else {
            await showDialog(result.message, '', 'Dismiss');
        }
    } catch (error) {
        await showDialog(error.message, '', 'Dismiss');
    }
}


async function toggleUserStatus(toggle) {
    const btnmembermodal = document.querySelectorAll("#btnmemmodal");
    const btn = btnmembermodal[0];
    const requestData = JSON.parse(btn.getAttribute("data-request"));
    if (toggle.checked) {
        const confirm = await showDialog('Deactivating this member will restrict their access to certain features. Are you sure you want to proceed?', 'Proceed', 'Cancel');
        if (confirm) {
            btnmembermodal.forEach((button, index) => {
                button.classList.add("disabled-link");
                button.disabled = true;
            })
            await deactivateMember(requestData);
        } else {
            toggle.checked = false;
        }
    } else {
        btnmembermodal.forEach((button, index) => {
            button.classList.remove("disabled-link");
            button.disabled = false;
        })
    }
}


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

function toPercentage(value) {
    return `${(value * 100).toFixed()}`;
}

// Initial chart render
getAllUsers();
getAllMembers();
getAllEvents();
getAllModules();
getAllAccounts();
//renderBarChart();
//updateNumberOfMembers();



//TRASH CODE
/* function updateCommunityNumber() {
    const numdiv = document.getElementById("comnum");
    const filteredComMembers = membersData.filter(x => x.membershipType.includes('Community Membership')).length;
    numdiv.innerText = filteredComMembers;
    numdiv.style.display = 'block';
}

function updateKeyNumber() {
    const numdiv = document.getElementById("keynum");
    const filteredComMembers = membersData.filter(x => x.membershipType.includes('Key Access Membership')).length;
    numdiv.innerText = filteredComMembers;
    numdiv.style.display = 'block';
}

function updateCreateNumber() {
    const numdiv = document.getElementById("crenum");
    const filteredComMembers = membersData.filter(x => x.membershipType.includes('Creative Workspace Membership')).length;
    numdiv.innerText = filteredComMembers;
    numdiv.style.display = 'block';
} */
//Obsolete function don't use
/* function setProgress4(elementId, percent) {
    const progressBar = document.getElementById(elementId);
    const rotation = percent * 3.6; // Convert percentage to degrees
    const fill = progressBar.querySelector('.fill');
    const text = progressBar.querySelector('.inside-circle');
    fill.style.transform = `rotate(${rotation}deg)`;
    text.textContent = `${percent}%`;
} */
