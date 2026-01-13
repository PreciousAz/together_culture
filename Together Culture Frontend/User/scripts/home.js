document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
});

function updateName() {
    const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
    if (tmpUser) {
        document.querySelector("h2#userName").textContent = `Welcome Back, ${tmpUser.name}!`;
    }
}

async function CheckRequestExist() {
    try {
        const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        if (tmpUser) {
            const response = await fetch(`${globalVariables.apiUrl}member/${tmpUser.id}`, {
                method: "GET",
                "Content-Type": "application/json"
            })
            const result = await response.json();
            if (result.exists) {
                return true;
            } else {
               return false;
            }
        }else{
            return false;
        }
    } catch (error) {
        return false;
    }
}

/* const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".select-btn");

buttons.forEach((button, index) => {
    button.addEventListener("click", function () {
        // Remove "selected" class from all cards
        cards.forEach(card => card.classList.remove("selected"));

        // Add "selected" class to the clicked card
        cards[index].classList.add("selected");
    });
}); */

async function updateRequest() {
    const accessText = document.getElementById("accessText");
    const memberText = document.getElementById("memberText");
    const exits = await CheckRequestExist();
        if (exits) {
            accessText.innerText = 'Resquest Pending';
            memberText.innerText = 'Resquest Pending';
            accessText.classList.remove("btn-custom");
            memberText.classList.remove("btn-custom");
            accessText.classList.add("disabled-link");
            memberText.classList.add("disabled-link");
            /* localStorage.removeItem(stringStore.requestkey);
            localStorage.setItem(stringStore.requestkey, result.exists); */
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

async function updateProgress(percent) {
    const progress = document.getElementById("progressBar");
    const textpercent = document.getElementById("textpercent2");
     const exists =  await CheckRequestExist();
     if (exists) {
        progress.style.width = 80 + "%";
        progress.style.backgroundColor = 'blue';
        textpercent.textContent = 80 + "%";
    } else {
        progress.style.width = percent + "%";
        textpercent.textContent = percent + "%";
    }
}

function sendRequest() {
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
        localStorage.setItem(stringStore.loginuserkey, JSON.stringify(tmpUser));
        const tmpUsers = JSON.parse(localStorage.getItem(stringStore.userkey));
        const existingRequest = JSON.parse(localStorage.getItem(stringStore.requestkey));
        const filteredUsers = tmpUsers.filter(x => x.id !== tmpUser.id);
        filteredUsers.push(tmpUser);

        if (existingRequest) {
            existingRequest.push(tmpUser);
            tmpRequests = existingRequest;
        } else {
            tmpRequests.push(tmpUser);
        }

        localStorage.setItem(stringStore.userkey, JSON.stringify(filteredUsers));
        localStorage.setItem(stringStore.requestkey, JSON.stringify(tmpRequests));
        updateRequest();
        alert('Request sent successfully');
        closeModal();
        updateProgress(80);
    }
}

updateName();
updateRequest();
updateProgress(50);