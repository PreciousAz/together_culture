

document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
});

// Function to Render Table
function renderTable(events) {
    const tableBody = document.getElementById('eventsTableBody');
    tableBody.innerHTML = ''; // Clear existing rows

    if (events.length) {
        events.forEach(event => {
            const completed = event.completed;
            const buttonClass = completed ? "disabled-link" : "action-btn done-icon";
            const row = document.createElement('tr');
            const safeJson = JSON.stringify(event).replace(/"/g, '&quot;');
            const safeJsonCompleted = JSON.stringify(event).replace(/"/g, '&quot;');
            row.innerHTML = `
            <td>${event.event_name}</td>
            <td><img src="${event.event_image}" alt="${event.event_name}'s banner"></td>
            <td>${getFormatDate(event.event_date)}</td>
            <td>${event.event_time}</td>
            <td>${event.event_interest}</td>
            <td>${event.organizer_name}</td>
            <td>
            <button class="${buttonClass}" data-request="${safeJsonCompleted}"  ${completed ? "disabled" : ""} onclick="completedEvent(this)">
              <span class="btn-text"><i class="bi bi-check2-all"></i></span>
              <span class="spinner"></span>
              </button>
              <button class="action-btn delete-btn" data-request="${safeJson}" onclick="deleteEvent(this)">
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
              <td>No active events at the moment.</td>
              <td></td>
              <td></td>
            `;
        tableBody.appendChild(row);
    }

}

function updateTotalEvents(num) {
    document.getElementById("totalevents").textContent = `${num}`
}

function updateCompletedEvenst(num) {
    document.getElementById("completedevents").textContent = `${num}`
}

function updateUpcomingEvenst(num) {
    document.getElementById("upcomingevents").textContent = `${num}`
}

async function getAllEvents() {
    const today = new Date().setHours(0, 0, 0, 0);
    try {
        const response = await fetch(`${globalVariables.apiUrl}event/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const completedEvents = result.data.filter(x => x.completed === true);
            const upcomingEvents = result.data.filter(event => new Date(event.event_date).setHours(0, 0, 0, 0) >= today);
            renderTable(result.data);
            updateTotalEvents(result.data.length);
            updateCompletedEvenst(completedEvents.length);
            updateUpcomingEvenst(upcomingEvents.length);
        } else {
            updateTotalEvents(0)
            updateCompletedEvenst(0);
            updateUpcomingEvenst(0);
        }
    } catch (error) {
        updateTotalEvents(0);
        updateCompletedEvenst(0);
        updateUpcomingEvenst(0);
    }
}

function getFormatDate(date) {
    return new Date(date).toDateString();
}

// Delete event Functionality
async function deleteEvent(button) {
    const btn = button;
    try {
        const confirm = await showDialog('Are you sure you want to delete this event?', 'Proceed', 'Cancel');
        if (confirm) {
            const requestData = JSON.parse(btn.getAttribute("data-request").replace(/&quot;/g, '"'));
            if (requestData) {
                btn.classList.add("loading");
                btn.disabled = true;
                const id = requestData.id;
                const deleteResponse = await fetch(`${globalVariables.apiUrl}event/remove/${id}`, {
                    method: "DELETE",
                });

                const deleteResult = await deleteResponse.json();
                if (deleteResult.success) {
                    setTimeout(async () => {
                        getAllEvents();
                        btn.classList.remove("loading");
                        btn.disabled = false;
                        await showDialog(deleteResult.message, 'Dismiss')
                    }, 3000)
                } else {
                    setTimeout(async () => {
                        btn.classList.remove("loading");
                        btn.disabled = false;
                        await showDialog('An error occurred while deleting event. Please try again later.', '', 'Dismiss');
                    }, 3000)
                }
            } else {
                await showDialog('Event data could not be retrieved', '', 'Try Again');
            }
        }
    } catch (error) {
        console.log("delete_function", error)
        setTimeout(async () => {
            btn.classList.remove("loading");
            btn.disabled = false;
            await showDialog(error.message, '', 'Dismiss')
        }, 3000)
    }
}

async function completedEvent(button) {
    const btn = button;
    try {
        const confirm = await showDialog('Are you sure you want to mark this event as complete?', 'Proceed', 'Cancel');
        if (confirm) {
            const requestData = JSON.parse(btn.getAttribute("data-request").replace(/&quot;/g, '"'));
            if (requestData) {
                btn.classList.add("loading");
                btn.disabled = true;
                const id = requestData.id;
                const deleteResponse = await fetch(`${globalVariables.apiUrl}event/completed/${id}`, {
                    method: "PATCH",
                });

                const deleteResult = await deleteResponse.json();
                if (deleteResult.success) {
                    setTimeout(async () => {
                        getAllEvents();
                        btn.classList.remove("loading");
                        btn.disabled = false;
                        await showDialog(deleteResult.message, 'Dismiss')
                    }, 3000)
                } else {
                    setTimeout(async () => {
                        btn.classList.remove("loading");
                        btn.disabled = false;
                        await showDialog('An error occurred while processing your request. Please try again later.', '', 'Dismiss');
                    }, 3000)
                }
            } else {
                await showDialog('Event data could not be retrieved', '', 'Try Again');
            }
        }
    } catch (error) {
        setTimeout(async () => {
            btn.classList.remove("loading");
            btn.disabled = false;
            await showDialog(error.message, '', 'Dismiss')
        }, 3000)
    }
}

function openModal() {
    const eventModal = document.getElementById("eventModal");
    eventModal.style.display = "block";
}

// Close Modal
function closeModal() {
    const eventModal = document.getElementById("eventModal");
    eventModal.style.display = "none";
}


document.getElementById("eventForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    const btn = this;
    // Clear Previous Errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    let isValid = true;
    const eventName = document.getElementById("eventName").value.trim();
    const eventImage = document.getElementById("eventImage").files[0];
    const eventDate = document.getElementById("eventDate").value;
    const eventTime = document.getElementById("eventTime").value;
    const interest = document.getElementById("interest").value;
    let selectedbenefit  = document.getElementById("benefit");
    const benefit = selectedbenefit.options[selectedbenefit.selectedIndex].text;
    const eventDesc = document.getElementById("eventDesc").value.trim();
    const organizerName = document.getElementById("organizerName").value.trim();
    const today = new Date().toISOString().split("T")[0];

    // Event Name Validation
    if (eventName === "") {
        document.getElementById("eventNameError").textContent = "Event Name is required.";
        isValid = false;
    }

    // Event Description Validation
    if (eventDesc === "") {
        document.getElementById("eventDescError").textContent = "Event Description is required.";
        isValid = false;
    }
    // Event Image Validation
    if (!eventImage) {
        document.getElementById("eventImageError").textContent = "Please upload an event image.";
        isValid = false;
    }

    // Event Date Validation (Must be future date)
    if (eventDate === "") {
        document.getElementById("eventDateError").textContent = "Event Date is required.";
        isValid = false;
    } else if (eventDate < today) {
        document.getElementById("eventDateError").textContent = "Event date must be in the future.";
        isValid = false;
    }

    // Event Time Validation
    if (eventTime === "") {
        document.getElementById("eventTimeError").textContent = "Event Time is required.";
        isValid = false;
    }

    // Interest Validation
    if (interest === "") {
        document.getElementById("interestError").textContent = "Please select an interest.";
        isValid = false;
    }

    if(benefit === ""){
        document.getElementById('benefitError').textContent = "Please select an benefit.";
        isValid = false;
    }

    // Organizer Name Validation
    if (organizerName === "") {
        document.getElementById("organizerNameError").textContent = "Organizer's Name is required.";
        isValid = false;
    }

    if (isValid) {
        try {
            btn.classList.add("loading");
            btn.disabled = true;
            let formData = new FormData();
            formData.append('image', eventImage);
            const event_name = eventName;
            const event_interest = interest;
            const organizer_name = organizerName;
            const event_date = eventDate;
            const event_time = eventTime;
            const event_desc = eventDesc;
            const event_benefit = benefit;
            const imageUploadResponse = await fetch(`${globalVariables.apiUrl}upload`, {
                method: "POST",
                body: formData
            })
            const uploadResult = await imageUploadResponse.json();
            if (uploadResult.success) {
                const event_image = uploadResult.url;
                const createEventResponse = await fetch(`${globalVariables.apiUrl}event/create`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ event_name, event_interest, organizer_name, event_date, event_time, event_image, event_desc, event_benefit })
                });
                const eventResult = await createEventResponse.json();
                if (eventResult.success) {
                    setTimeout(async () => {
                        getAllEvents();
                        this.reset();
                        btn.classList.remove("loading");
                        btn.disabled = false;
                        await showDialog(eventResult.message, 'Dismiss');
                        closeModal();
                    }, 3000);
                } else {
                    btn.classList.remove("loading");
                    btn.disabled = false;
                    await showDialog('An error occurred while creating the event. Please try again later.', '', 'Dismiss');
                }
            } else {
                btn.classList.remove("loading");
                btn.disabled = false;
                await showDialog('An error occurred while uploading the image. Please try again later.', '', 'Dismiss');
            }

        } catch (error) {
            btn.classList.remove("loading");
            btn.disabled = false;
            await showDialog(error.message, '', 'Dismiss');
        }
    }
});

// Initial Table Render
//renderTable();
getAllEvents();