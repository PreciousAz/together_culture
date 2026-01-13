document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card");
    const buttons = document.querySelectorAll(".select-btn");
    const chips = document.querySelectorAll(".chip");
    const submitBtn = document.querySelector(".submit-btn");

    let selectedCard = null;
    let selectedChip = null;

    // Card selection logic
    buttons.forEach((button, index) => {
        button.addEventListener("click", function () {
            cards.forEach(card => card.classList.remove("selected"));
            selectedCard = cards[index];
            selectedCard.classList.add("selected");
        });
    });

    // Chip selection logic
    chips.forEach(chip => {
        chip.addEventListener("click", function () {
            chips.forEach(c => c.classList.remove("selected-chip"));
            selectedChip = this.innerText;
            this.classList.add("selected-chip");
        });
    });

    // Submit button validation
    submitBtn.addEventListener("click", async function () {
        const button = this;
        if (!selectedCard || !selectedChip) {
            await showDialog('Please select a membership plan and interest area before submitting.','','Okay');
        } else {
            let token = localStorage.getItem(stringStore.token);
            const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
            const memberShipType = selectedCard.querySelector("h2").innerText;
            try {
                if (token && tmpUser) {
                    button.classList.add("loading");
                    button.disabled = true;
                    const response = await fetch(`${globalVariables.apiUrl}verify?token=${token}`, {
                        method: "POST",
                    });
                    const result = await response.json();
                    if (result.expired) {
                        token = result.token;
                        localStorage.removeItem(stringStore.token);
                        localStorage.setItem(stringStore.token,token);
                    }
                    const userId = tmpUser.id;
                    const email = tmpUser.email;
                    const interest = selectedChip;
                    const name = tmpUser.name;
                    const membership = getMembership(memberShipType);
                    const res = await fetch(`${globalVariables.apiUrl}member/request`, {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${token}`,
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({ userId,name, email, interest, membership }),
                    });
                    const reslt = await res.json();
                    if (reslt.success) {
                        setTimeout(async () => {
                            tmpUser.interest = interest;
                            tmpUser.membership = membership;
                            localStorage.removeItem(stringStore.loginuserkey);
                            localStorage.setItem(stringStore.loginuserkey,JSON.stringify(tmpUser));
                            button.classList.remove("loading");
                            button.disabled = false;
                            await showDialog(reslt.message,'Dismiss');
                            window.location.assign(stringStore.userpathkey);
                        }, 3000)
                    } else {
                        setTimeout(async () => {
                            button.classList.remove("loading");
                            button.disabled = false;
                            await showDialog(reslt.message,'','Dismiss');
                        }, 3000)
                    }
                } else {
                    await showDialog('No active user found','','Dismiss');
                }
            } catch (error) {
                button.classList.remove("loading");
                button.disabled = false;
                await showDialog(error.message,'','Dismiss');
                console.log('error', error);
            }

        }
    });
});

function getMembership(params) {
    return memberBenefits.find(x => x.name === params).memebership;
}