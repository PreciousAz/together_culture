


document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
});

try {
    let selectedDate = null;
} catch (error) {

}

// Populate Month and Year Dropdowns
function populateSelectors() {
    const monthSelect = document.getElementById("month");
    const yearSelect = document.getElementById("year");
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    for (let i = 0; i < 12; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = months[i];
        monthSelect.appendChild(option);
    }
    const currentYear = new Date().getFullYear();
    //currentYear-10 //to go backwards
    for (let i = currentYear; i <= currentYear + 15; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        yearSelect.appendChild(option);
    }
    monthSelect.value = new Date().getMonth();
    yearSelect.value = new Date().getFullYear();
}

// Generate Calendar
function generateCalendar() {
    const monthSelect = document.getElementById("month");
    const yearSelect = document.getElementById("year");
    const calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    //get details of thr day
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    const today = currentDate.getDate();

    //get user selction
    const selectedMonth = parseInt(monthSelect.value);
    const selectedYear = parseInt(yearSelect.value);
    const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        let emptyDiv = document.createElement("div");
        calendar.appendChild(emptyDiv);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        let dayDiv = document.createElement("div");
        dayDiv.classList.add("day");
        dayDiv.textContent = day;
        if (selectedYear === currentYear && selectedMonth < currentMonth) {
            dayDiv.classList.add("disabled");
        } else {
            if (selectedYear > currentYear) {
                dayDiv.onclick = () => openModal(selectedYear, selectedMonth, day);
            } else {
                if (selectedMonth === currentMonth && day < today) {
                    dayDiv.classList.add("disabled");
                } else {
                    dayDiv.onclick = () => openModal(selectedYear, selectedMonth, day);
                }
            }
        }


        // Check if event exists
        let event = getEvent(selectedYear, selectedMonth, day);
        if (event) {
            let eventDiv = document.createElement("div");
            eventDiv.classList.add("event");
            eventDiv.textContent = event;


            let removeBtn = document.createElement("button");
            removeBtn.classList.add("remove-btn");
            removeBtn.innerHTML = "&times;";
            removeBtn.onclick = (e) => {
                e.stopPropagation(); // Prevent opening modal
                removeEvent(selectedYear, selectedMonth, day);
            };

            eventDiv.appendChild(removeBtn);
            dayDiv.appendChild(eventDiv);
        }

        calendar.appendChild(dayDiv);
    }
}

// Open Modal
function openModal(year, month, day) {
    const eventModal = document.getElementById("eventModal");
    selectedDate = { year, month, day };
    setEventText(year, month, day);
    eventModal.style.display = "block";
}

//populate input field with saved event when opening the modal
function setEventText(year, month, day) {
    let eventText = document.getElementById("eventText");
    var tmpEvent = getEvent(year, month, day);
    if (tmpEvent) {
        eventText.value = tmpEvent;
        tmpEvent = '';
    }
}

// Close Modal
function closeModal() {
    const eventModal = document.getElementById("eventModal");
    document.getElementById("eventText").value = '';
    eventModal.style.display = "none";
}

// Save Event
function saveEvent() {
    const eventText = document.getElementById("eventText").value.trim();
    if (!eventText) return alert("Please enter an event title.");
    let events = JSON.parse(localStorage.getItem("events")) || {};
    const key = `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`;
    events[key] = eventText;
    localStorage.setItem("events", JSON.stringify(events));
    closeModal();
    generateCalendar();
}

// Get Saved Event
function getEvent(year, month, day) {
    let events = JSON.parse(localStorage.getItem("events")) || {};
    return events[`${year}-${month}-${day}`] || null;
}

// Remove Event
function removeEvent(year, month, day) {
    let events = JSON.parse(localStorage.getItem("events")) || {};
    delete events[`${year}-${month}-${day}`];
    localStorage.setItem("events", JSON.stringify(events));
    generateCalendar();
}

document.getElementById("year").addEventListener('change', () => {
    generateCalendar();
});

document.getElementById("month").addEventListener('change', () => {
    generateCalendar();
});

function displayPastEvents(passEvents) {
    const pastList = document.getElementById("pastevents");
    pastList.innerHTML = ""; // Clear existing content

    passEvents.forEach(event => {
        const pastCard = document.createElement("div");
        pastCard.classList.add("past-card");

        pastCard.innerHTML = `
            <img src="${event.event_image}" alt="${user.event_name}">
            <div class="event-info">
                <h3>${event.event_name}</h3>
                <p>${event.event_desc}</p>
                <span>Interest: ${event.event_interest}</span>
                <span>Date: ${event.event_date}</span>
                <span>Time: ${event.event_time}</span>
            </div>
        `;

        pastList.appendChild(pastCard);
    });
}

async function displayUpcomingEvents(upcomingEvents) {
    const pastList = document.getElementById("upcomingevents");
    pastList.innerHTML = ""; // Clear existing content
    const userBookedEvents = await getAllBookings();
    upcomingEvents.forEach(event => {
        const bookedEvents = userBookedEvents.some(ev => ev.event_id === event.id);
        const buttonClass = bookedEvents ? "disabled-link" : "btn-custom";
        const pastCard = document.createElement("div");
        pastCard.classList.add("past-card");
        const safeJson = JSON.stringify(event).replace(/"/g, '&quot;');
        pastCard.innerHTML = `
            <img src="${event.event_image}" alt="${event.event_name}">
            <div class="event-info">
                <h3>${event.event_name}</h3>
                <p>${event.event_desc}</p>
                <span>Interest: ${event.event_interest}</span>
                <span>Date: ${getFormatDate(event.event_date)}</span>
                <span>Time: ${event.event_time}</span>
                <div class="btn-div">
                <button class="${buttonClass}"  data-request="${safeJson}" ${bookedEvents ? "disabled" : ""} onclick="bookEvent(this)">
                  ${bookedEvents ? "Booked" : "Book Now"}
                </button>
                </div>
            </div>
        `;

        pastList.appendChild(pastCard);
    });
}

function getFormatDate(date) {
    return new Date(date).toDateString();
}

async function bookEvent(button) {
    const btn = button;
    try {
        const currentUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        const requestData = JSON.parse(btn.getAttribute("data-request").replace(/&quot;/g, '"'));
        let membership = currentUser.membership;
        const memeberBenefits = memberBenefits.find(x => x.name.includes(membership)).benefits;
        const event_id = requestData.id;
        const user_id = currentUser.id;
        const benefit = requestData.event_benefit;
        const benefitExist = memeberBenefits.some( x => x.name.includes(benefit))
        const confirm = await showDialog(`You're about to book ${requestData.event_name}, scheduled for ${getFormatDate(requestData.event_date)}`, 'Yes, proceed', 'Cancel');
        if (confirm) {
            const response = await fetch(`${globalVariables.apiUrl}book`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ event_id, user_id })
            });
            const result = await response.json();
            if (result.success) {
                if(benefitExist){
                    const benefitResult = await addUsedBenefist(user_id,benefit);
                }
                setTimeout(async () => {
                    await showDialog(result.message, 'Dismiss');
                    btn.textContent = 'Booked',
                        btn.disabled = true;
                    btn.classList.add("disabled-link");
                }, 500);
            } else {
                await showDialog(result.message, '', 'Dismiss');
            }
        }
    } catch (error) {
        setTimeout(async () => {
            await showDialog(error.message, '', 'Dismiss');
        }, 500)
    }
}

async function addUsedBenefist(id, benefits) {
    try {
        const user_id = id;
        const benefit = benefits;
        const response = await fetch(`${globalVariables.apiUrl}benefits`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ user_id, benefit })
        });
        const result = await response.json();
        if (result.success) {
            return true;
        } else {
            return false;
        }
    } catch (error) {
        return false;
    }
}

async function getAllEvents() {
    const today = new Date().setHours(0, 0, 0, 0);
    try {
        const response = await fetch(`${globalVariables.apiUrl}event/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const upcomingEvents = result.data.filter(event => new Date(event.event_date).setHours(0, 0, 0, 0) >= today);
            const pastEvents = result.data.filter(event => new Date(event.event_date).setHours(0, 0, 0, 0) < today);
            displayUpcomingEvents(upcomingEvents);
            displayPastEvents(pastEvents);
        } else {
            displayUpcomingEvents([]);
            displayPastEvents([]);
        }
    } catch (error) {
        displayUpcomingEvents([]);
        displayPastEvents([]);
    }
}

async function getAllBookings() {
    try {
        const currentUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        const response = await fetch(`${globalVariables.apiUrl}bookings/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const bookings = result.data;
            return bookings.filter(book => book.user_id === currentUser.id);
        } else {
            return [];
        }
    } catch (error) {
        return [];
    }
}
// Initialize
populateSelectors();
generateCalendar();
getAllEvents();

