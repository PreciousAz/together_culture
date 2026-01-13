
function validateFullName(name) {
    let namePattern = /^[A-Z][a-z]+(?:\s[A-Z][a-z]+)+$/;

    if (namePattern.test(name)) {
        return true;
    } else {
        return false;
    }
}

function validateUKPhoneNumber(phone) {
    let phonePattern = /^(?:\+44|0)7\d{9}$/;
    //let phonePattern = /^(?:\+44\s?|0)7\d{9}$/;
    if (phonePattern.test(phone)) {
        return true;
    } else {
        return false;
    }
}

function validateUsername(username) {
    if (!username) {
        return { valid: false, error: "Username is required." };
    }

    // Must be alphanumeric, between 3–20 characters
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return { valid: false, error: "Username can only contain letters, numbers, and underscores." };
    }

    // Reject if only numbers
    if (/^\d+$/.test(username)) {
        return { valid: false, error: "Username cannot be only numbers." };
    }

    if (username.length < 3 || username.length > 20) {
        return { valid: false, error: "Username must be between 3 and 20 characters long." };
    }

    return { valid: true };
}

//+44 791 1123456
//07911123456
document.getElementById("signupForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    let isValid = true;
    const button = this;
    const errorMessage = document.getElementById("errorMessage");
    errorMessage.style.color = 'red';
    errorMessage.innerText = '';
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

    validateField("fullname", "Full name is required.");
    validateField("email", "Email is required.");
    validateField("username", "Username is required.");
    validateField("phone", "Phone number is required.");
    validateField("password", "Password is required.");
    validateField("confirmPassword", "Please confirm your password.");
    validateField("month", "Select your birth month.");
    validateField("day", "Select your birth day.");
    validateField("year", "Select your birth year.");
    //validateField("interest", "Select an interest.");
    //validateField("membership", "Select membership type.");

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const name = document.getElementById("fullname").value;
    const phone = document.getElementById("phone").value;
    const username = document.getElementById("username").value;
    if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
        isValid = false;
    }

    if (password.length < 8) {
        document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    if (!validateFullName(name)) {
        document.getElementById("fullnameError").textContent = "Invalid Full Name, please check and try again";
        isValid = false;
    }

    const usernameValidation = validateUsername(username);
    if (!usernameValidation.valid) {
        document.getElementById("usernameError").textContent = `${usernameValidation.error}`;
        isValid = false;
    }

    if (!validateUKPhoneNumber(phone)) {
        document.getElementById("phoneError").textContent = "Invalid UK Phone Number";
        isValid = false;
    }

    if (isValid) {
        const password = document.getElementById("password").value;
        const email = document.getElementById("email").value;
        const month = document.getElementById("month").value;
        const day = document.getElementById("day").value;
        const year = document.getElementById("year").value;
        const dob = `${month} ${day}, ${year}`;
        try {
            button.classList.add("loading");
            button.disabled = true;
            const response = await fetch(`${globalVariables.apiUrl}createaccount`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, username, phone, email, dob, password })
            });

            const result = await response.json();
            if (result.success) {
                this.reset();
                setTimeout(async () => {
                    await showDialog(result.message, 'Proceed');
                    button.classList.remove("loading");
                    button.disabled = false;
                    localStorage.setItem(stringStore.useremailkey, email);
                    window.location.assign(stringStore.loginpathkey);
                }, 3000);
            } else {
                setTimeout(async () => {
                    button.classList.remove("loading");
                    button.disabled = false;
                    await showDialog(result.message, '', 'Dismiss');
                    //errorMessage.textContent = ;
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
});

function checkPasswordStrength() {
    const password = document.getElementById("password").value;
    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");
    const progressWrapper = document.getElementById("progressWrapper");

    if (password.length === 0) {
        progressWrapper.style.display = "none";
        strengthText.style.display = "none";
        return;
    }

    progressWrapper.style.display = "block";
    strengthText.style.display = "block";

    const lengthRule = password.length >= 8;
    const upperRule = /[A-Z]/.test(password);
    const lowerRule = /[a-z]/.test(password);
    const numberRule = /[0-9]/.test(password);
    const specialRule = /[\W_]/.test(password);

    let score = lengthRule + upperRule + lowerRule + numberRule + specialRule;
    let strength = ["Weak", "Fair", "Good", "Strong", "Very Strong"];
    let colors = ["red", "orange", "yellow", "blue", "green"];
    let width = ["20%", "40%", "60%", "80%", "100%"];

    strengthBar.style.width = width[score - 1] || "0%";
    strengthBar.style.backgroundColor = colors[score - 1] || "transparent";
    strengthText.textContent = strength[score - 1] || "Enter a strong password";
    strengthText.style.color = colors[score - 1] || "black";
}


function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    field.type = field.type === "password" ? "text" : "password";
}



//TRASH CODE
/* const tmpUser = new User(name, email, phone, username, password, dob, '', '', '');
const existingUser = JSON.parse(localStorage.getItem(stringStore.userkey));
let tmpUsers = [];
if (existingUser) {
    existingUser.push(tmpUser)
    tmpUsers = existingUser;
} else {
    tmpUsers.push(tmpUser)
}
localStorage.setItem(stringStore.userkey, JSON.stringify(tmpUsers));
alert(stringStore.signupsuccessfulkey);
this.reset();
window.location.assign(stringStore.loginpathkey); */