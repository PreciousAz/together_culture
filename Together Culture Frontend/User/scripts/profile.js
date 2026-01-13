

function loadUserDetails() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const username = document.getElementById("username");
    const phone = document.getElementById("phone");
   /*  const interest = document.getElementById("interest");
    const membership = document.getElementById("membership"); */
    const dob = document.getElementById("dob");
    const role = document.getElementById("roleparam");
    const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
    if (tmpUser) {
        document.getElementById("profilename").innerText = tmpUser.name;
        name.textContent = tmpUser.name;
        email.textContent = tmpUser.email;
        username.textContent = tmpUser.username;
        phone.textContent = tmpUser.phone;
       /*  interest.textContent = tmpUser.interest;
        membership.textContent = tmpUser.membership; */
        dob.textContent = tmpUser.dob;
        role.textContent = tmpUser.role;
    }
}


loadUserDetails();