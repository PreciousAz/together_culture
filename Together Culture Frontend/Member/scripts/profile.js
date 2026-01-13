




document.getElementById("updateForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    const btn = this;
    const formDiv = document.getElementById("targetFormDiv");
    const inputs = document.querySelectorAll("input, button");
    const name = document.getElementById("inputname").value.trim();
    const phone = document.getElementById("inputphone").value.trim();

    if (name === "" || phone === "") {
        alert("Please fill in all fields.");
        return;
    }

    try {
        const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
        btn.classList.add("loading");
        btn.disabled = true;
        const id = tmpUser.id;
        const response = await fetch(`${globalVariables.apiUrl}update/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, phone })
        })
        const result = await response.json();
        if(result.success){
            this.reset();
            tmpUser.name = name;
            tmpUser.phone = phone;
            localStorage.removeItem(stringStore.loginuserkey);
            localStorage.setItem(stringStore.loginuserkey,JSON.stringify(tmpUser));
            loadUserDetails();
            setTimeout(async () => {
              alert('User profile updated successfully');
                btn.classList.remove("loading");
                btn.disabled = false;
                formDiv.classList.toggle("disabled-div");
                inputs.forEach(input => input.disabled = !input.disabled);
            }, 3000);
        }else{
            setTimeout(async () => {
                alert('Error updating user profile, please try again later');
                btn.classList.remove("loading");
                btn.disabled = false;
            }, 3000);
        }
    } catch (error) {
        console.log(error);
        btn.classList.remove("loading");
        btn.disabled = false;
    }
});


function activateUpdateProfile() {
    const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
    const formDiv = document.getElementById("targetFormDiv");
    formDiv.classList.toggle("disabled-div");
    const inputs = document.querySelectorAll("input, button");
    inputs.forEach(input => input.disabled = !input.disabled);
    const name = document.getElementById("inputname");
    const phone = document.getElementById("inputphone");
    name.value = tmpUser.name;
    phone.value = tmpUser.phone;
}

function loadUserDetails() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const username = document.getElementById("username");
    const phone = document.getElementById("phone");
    const interest = document.getElementById("interest");
    const membership = document.getElementById("membership");
    const dob = document.getElementById("dob");
    const memtypediv = document.getElementById("memtypediv");
    const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
    if (tmpUser) {
        document.getElementById("profilename").innerText = tmpUser.name;
        name.textContent = tmpUser.name;
        email.textContent = tmpUser.email;
        username.textContent = tmpUser.username;
        phone.textContent = tmpUser.phone;
        interest.textContent = tmpUser.interest;
        membership.textContent = tmpUser.membership;
        dob.textContent = tmpUser.dob;
        memtypediv.textContent = tmpUser.membership;
    }
}

loadUserDetails();