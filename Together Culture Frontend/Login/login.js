
document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = this;
    // Get values
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessage = document.getElementById("errorMessage");
    errorMessage.style.color = 'red';
    // Get error fields
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    // Reset errors
    emailError.textContent = "";
    passwordError.textContent = "";

    const termsCheckbox = document.getElementById("rememberMe");
    if (termsCheckbox.checked) {
        //alert("Terms accepted!");
    } else {
        //alert("Please tick remember me before submitting.");
    }

    let isValid = true;

    // Email validation
    if (!email) {
        emailError.textContent = "Email is required.";
        isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        emailError.textContent = "Enter a valid email.";
        isValid = false;
    }

    // Password validation
    if (!password) {
        passwordError.textContent = "Password is required.";
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    // If valid, simulate login
    if (isValid) {
        if (email === stringStore.adminemailkey && password === stringStore.adminpasswordkey) {
            button.classList.add("loading");
            button.disabled = true;
            setTimeout(async () => {
                button.classList.remove("loading");
                button.disabled = false;
                await showDialog('Welcome to the Admin Dashboard – the ultimate tool for efficiently managing user data with ease and precision!', 'Proceed',);
                localStorage.setItem(stringStore.isLoggedInkey, "true");
                localStorage.removeItem(stringStore.loginuserkey);
                localStorage.removeItem(stringStore.token);
                this.reset();
                window.location.assign(stringStore.adminpathkey);
            }, 3000);

        } else {
            try {
                button.classList.add("loading");
                button.disabled = true;
                const response = await fetch(`${globalVariables.apiUrl}login`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                });
                const result = await response.json();
                if (result.success) {
                    const user = result.data.user;
                    if (user.deactivate) {
                        setTimeout(async () => {
                            await showDialog('This account is currently deactivated. Please contact the administrator for assistance with reactivation.', '', 'Dismiss');
                            button.classList.remove("loading");
                            button.disabled = false;
                        }, 3000)
                    } else {
                        this.reset();
                        localStorage.removeItem(stringStore.useremailkey);
                        localStorage.removeItem(stringStore.token)
                        localStorage.removeItem(stringStore.loginuserkey);
                        localStorage.setItem(stringStore.token, result.data.token);
                        localStorage.setItem(stringStore.loginuserkey, JSON.stringify(user))
                        localStorage.setItem(stringStore.isLoggedInkey, "true");
                        localStorage.setItem(stringStore.useremailkey, email);
                        setTimeout(() => {
                            button.classList.remove("loading");
                            button.disabled = false;
                            if (user.role === 'member') {
                                window.location.assign(stringStore.memberpathkey);
                            } else if (user.role === 'user') {
                                window.location.assign(stringStore.userpathkey);
                            }
                        }, 3000);
                    }
                } else {
                    setTimeout(async () => {
                        button.classList.remove("loading");
                        button.disabled = false;
                        await showDialog(result.message, '', 'Dismiss');
                        //errorMessage.textContent = result.message;
                    }, 3000)
                }
            } catch (error) {
                button.classList.remove("loading");
                button.disabled = false;
                console.error("Error:", error);
                await showDialog(error.message, '', 'Dismiss');
                //errorMessage.textContent = error.message;
            }
        }
    }
});

function updateEmailInput() {
    const tmpUser = localStorage.getItem(stringStore.useremailkey);
    const email = document.getElementById("email");
    if (tmpUser) {
        email.value = tmpUser;
    }
}

function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    field.type = field.type === "password" ? "text" : "password";
}

updateEmailInput();


//TRASH CODE
//const tmpUser = JSON.parse(localStorage.getItem(stringStore.userkey));
/* if (tmpUser) {
    console.log('tmpuser',tmpUser);
    if(Array.isArray(tmpUser)){
        const currentUser = tmpUser.filter(x => x.email === email);
    }else{
        const currentUser = tmpUser;
    }
    
    if(currentUser && currentUser.length > 0){
        if (currentUser[0].password === password) {
            if (currentUser[0].request === stringStore.accepted) {
                localStorage.setItem(stringStore.loginuserkey,JSON.stringify(currentUser[0]))
                localStorage.setItem(stringStore.isLoggedInkey, "true");
                alert(stringStore.loginsuccessfullkey);
                this.reset();
                window.location.assign(stringStore.memberpathkey);
            } else {
                localStorage.setItem(stringStore.loginuserkey,JSON.stringify(currentUser[0]))
                localStorage.setItem(stringStore.isLoggedInkey, "true");
                alert(stringStore.loginsuccessfullkey);
                this.reset();
                window.location.assign(stringStore.userpathkey);
            }
        } else {
            alert(stringStore.incorrectkey);
        }
    }else{
        alert(stringStore.notfoundkey);
    }
} else {
    alert('hi')
    alert(stringStore.notfoundkey);
    this.reset();
} */