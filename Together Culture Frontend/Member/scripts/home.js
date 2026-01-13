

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

function displayUsers(memdata) {
    const userList = document.getElementById("userList");
    userList.innerHTML = ""; // Clear existing content

    memdata.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("user-card");

        userCard.innerHTML = `
            <img src="/Assets/user.png" alt="${user.name}">
            <div class="user-info">
                <h3>${user.name}</h3>
                <p>${user.membership}</p>
            </div>
        `;

        userList.appendChild(userCard);
    });
}

function renderBarChart() {
    const userEventData = [5, 7];
    const chart = document.getElementById('barChart');
    chart.innerHTML = ''; // Clear previous chart

    userEventData.forEach(value => {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = `${value}%`; // Set height based on percentage

        const barLabel = document.createElement('span');
        barLabel.textContent = `${value}%`;

        bar.appendChild(barLabel);
        chart.appendChild(bar);
    });
}

async function getAllMembers() {
    try {
        const currentUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        const response = await fetch(`${globalVariables.apiUrl}member/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            displayUsers(result.data.filter(x => x.id !== currentUser.id));
        } else {
            displayUsers([]);
        }
    } catch (error) {
        displayUsers([]);
    }
}

async function getUsedBenefits() {
    try {
        const currentUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        const usedBenefitsDiv = document.getElementById("usedcount");
        const response = await fetch(`${globalVariables.apiUrl}benefits/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const usedBenefits = result.data.filter(x => x.user_id === currentUser.id);
            if (usedBenefits.length) {
                usedBenefitsDiv.textContent = `${usedBenefits.length}%`;
            } else {
                usedBenefitsDiv.textContent = `0%`;
            }
        } else {
            usedBenefitsDiv.textContent = `0%`;
        }
    } catch (error) {

    }
}
updateName();
// Initial chart render
renderBarChart();
// Load users when page loads
getAllMembers();
getUsedBenefits();