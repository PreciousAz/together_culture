



async function createMembershipCard() {
    const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
    const container = document.getElementById("membership-container");
    const card = document.createElement("div");
    if (tmpUser) {
        let membership = tmpUser.membership;
        try {
            const response = await fetch(`${globalVariables.apiUrl}member/request?id=${tmpUser.id}`, {
                method: "GET",
            });
            const result = await response.json();
            if (result.success) {
                membership = result.data.membership;
            }
        } catch (error) {

        }
        const userBenefits = await getUsedBenefits(tmpUser.id);
        const memebershipType = memberBenefits.find(x => x.name.includes(membership));
        if (memebershipType) {
            card.classList.add("card");

            const title = document.createElement("h2");
            title.textContent = memebershipType.name;

            const list = document.createElement("ul");
            memebershipType.benefits.forEach(benefit => {
                const usedBenefit = userBenefits.some( x => benefit.name.includes(x.benefit))
                const listItem = document.createElement("li");
                const usedparam = document.createElement("p");
                usedparam.textContent = usedBenefit ? 'Used ✅' : '';
                listItem.textContent = benefit.name + ' ' + benefit.sub;
                if(usedBenefit){
                    listItem.appendChild(usedparam);
                }

                list.appendChild(listItem);
            });

            card.appendChild(title);
            card.appendChild(list);
            container.appendChild(card);
        } else {
            const noMember = document.createElement("p");
            noMember.textContent = 'No user subscription found';
            container.appendChild(noMember);
        }
    } else {
        const noMember = document.createElement("p");
        noMember.textContent = 'No user subscription found';
        container.appendChild(noMember);
    }
}

async function getUsedBenefits(userid) {
    try {
        const response = await fetch(`${globalVariables.apiUrl}benefits/all`, {
            method: "GET",
        });
        const result = await response.json();
        if (result.success) {
            const usedBenefits = result.data.filter(x => x.user_id === userid);
           return usedBenefits;
        }else{
            return []
        }
    } catch (error) {
      return []
    }
}

createMembershipCard();