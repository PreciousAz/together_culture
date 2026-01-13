document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
});

function getTimeAgo(dateString) {
    const givenDate = new Date(dateString);
    const now = new Date();

    const diffInMs = now - givenDate;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays < 1) return "Today";
    if (diffInDays === 1) return "Yesterday";

    const weeks = Math.floor(diffInDays / 7);
    if (weeks > 0 && weeks < 4) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;

    const months = Math.floor(diffInDays / 30);
    if (months > 0 && months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;

    const years = Math.floor(diffInDays / 365);
    if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;

    return `${diffInDays} days ago`;
}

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

async function displayContentModulus(contents) {
    const modulusList = document.getElementById("modulus");
    modulusList.innerHTML = ""; // Clear existing content
    if(contents.length){
        const requested = await checkRequest();
        const buttonClass = requested ? "disabled-btn" : "details";
        contents.forEach(modulu => {
            const modulusCard = document.createElement("div");
            modulusCard.classList.add("modulus-card");
    
            modulusCard.innerHTML = `
                <img src="${modulu.module_image}" alt="${modulu.module_image}">
                <div class="modulus-info">
                    <h2>Course</h2>
                    <p>${modulu.module_name}</p>
                    <span>${getTimeAgo(modulu.createdAt)}</span>
                    <div class="btn-div">
                    <h5>Unlock by becoming a member</h5>
                    <button class="${buttonClass}" onclick="openMemberRequest()" ${requested ? "disabled" : ""}>${requested ? "Request Pending":"Unlock to gain full access"}</button>
                    </div>
                </div>
            `;
    
            modulusList.appendChild(modulusCard);
        });
    }else{
        const pdiv = document.createElement("p");
        pdiv.textContent = 'No module avaliable'
        modulusList.appendChild(pdiv)
    }
   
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
        displayContentModulus();
        alert('Request sent successfully');
        closeModal();
    }
}

function openModal() {
    const eventModal = document.getElementById("eventModal");
    eventModal.style.display = "block";
  }
  
  // Close Modal
  function closeModal() {
    const eventModal = document.getElementById("eventModal");
    document.getElementById("membershipError").textContent = "";
     document.getElementById("interestError").textContent = ""
    eventModal.style.display = "none";
  }

  async function getAllContents() {
    try {
        const response = await fetch(`${globalVariables.apiUrl}content/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const contents = result.data;
            displayContentModulus(contents)
        } else {
            displayContentModulus([])
        }
    } catch (error) {
        displayContentModulus([])
    }
}

getAllContents();
//displayContentModulus();