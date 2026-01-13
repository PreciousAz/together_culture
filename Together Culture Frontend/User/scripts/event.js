document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
});

async function checkRequest() {
    try {
        const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        if(tmpUser){
            const response = await fetch(`${globalVariables.apiUrl}member/${tmpUser.id}`, {
                method: "GET",
                "Content-Type": "application/json"
            })
            const result = await response.json();
            if(result.exists){
                return true;
            }else{
                return false;
            }
        }else{
            return false;
        }
    } catch (error) {
        return false;
    }
}

function displayPastEvents(passEvents) {
    const pastList = document.getElementById("pastevents");
    pastList.innerHTML = ""; // Clear existing content

    if(passEvents.length){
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
    }else{
        const pdiv = document.createElement("p");
        pdiv.textContent = 'No pass event'
        pastList.appendChild(pdiv)
    }
}

 async function displayUpcomingEvents(upcomingEvents) {
    const pastList = document.getElementById("upcomingevents");
    pastList.innerHTML = ""; // Clear existing content
    if(upcomingEvents.length){
        const requested = await checkRequest();
        const buttonClass = requested ? "disabled-btn" : "details";
        upcomingEvents.forEach(event => {
            const pastCard = document.createElement("div");
            pastCard.classList.add("past-card");
    
            pastCard.innerHTML = `
                <img src="${event.event_image}" alt="${event.event_name}">
                <div class="event-info">
                <h3>${event.event_name}</h3>
                    <p>${event.event_desc}</p>
                    <span>Time: ${event.event_time}</span>
                    <div class="btn-div">
                    <button class="${buttonClass}" onclick="openMemberRequest()" ${requested ? "disabled" : ""}>${requested ? "Request Pending":"Unlock to gain full access"}</button>
                    </div>
                </div>
            `;
    
            pastList.appendChild(pastCard);
        });
    }else{
        const pdiv = document.createElement("p");
        pdiv.textContent = 'No upcoming event'
        pastList.appendChild(pdiv)
    }
    
}

function getFormatDate(date) {
    return new Date(date).toDateString();
}

function openMemberRequest(){
    const path = '/MemberRequest/request.html';
    window.location.assign(path)
}

function sendRequest(){
    let isValid = true;
    function validateField(id, message) {
        const field = document.getElementById(id);
        const error = document.getElementById(id + "Error");
        if (!field.value) {
            error.textContent = message;
            isValid = false;
        } else {
            error.textContent = "";
        }
    }

    validateField("interest", "Select an interest.");
    validateField("membership", "Select membership type.");

    if (isValid) {
        let tmpRequests = [];
        const interest = document.getElementById("interest").value;
        const membership = document.getElementById("membership").value;
        const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        tmpUser.membership = membership;
        tmpUser.interest = interest;
        localStorage.removeItem(stringStore.loginuserkey)
        localStorage.setItem(stringStore.loginuserkey,JSON.stringify(tmpUser));
        const tmpUsers = JSON.parse(localStorage.getItem(stringStore.userkey));
        const existingRequest = JSON.parse(localStorage.getItem(stringStore.requestkey));
        const filteredUsers = tmpUsers.filter(x => x.id !== tmpUser.id);
        filteredUsers.push(tmpUser);

        if(existingRequest){
            existingRequest.push(tmpUser);
            tmpRequests = existingRequest;
        }else{
            tmpRequests.push(tmpUser);
        }

        localStorage.setItem(stringStore.userkey,JSON.stringify(filteredUsers));
        localStorage.setItem(stringStore.requestkey,JSON.stringify(tmpRequests));
        displayUpcomingEvents();
        alert('Request sent successfully');
        closeModal();
    }
}

function openModal() {
    const eventModal = document.getElementById("eventModal");
    eventModal.style.display = "block";
  }
  
  async function getAllEvents() {
    const today = new Date().setHours(0,0,0,0);
    try {
        const response = await fetch(`${globalVariables.apiUrl}event/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const upcomingEvents = result.data.filter(event => new Date(event.event_date).setHours(0,0,0,0) >= today);
            const pastEvents = result.data.filter(event => new Date(event.event_date).setHours(0,0,0,0) < today);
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
  // Close Modal
  function closeModal() {
    const eventModal = document.getElementById("eventModal");
    document.getElementById("membershipError").textContent = "";
     document.getElementById("interestError").textContent = ""
    eventModal.style.display = "none";
  }

// Initialize
getAllEvents();