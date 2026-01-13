



 async function createMembershipCard() {
    const tmpUser = JSON.parse(localStorage.getItem(stringStore.loginuserkey));
    const container = document.getElementById("membership-container");
    const card = document.createElement("div");
    if(tmpUser){
        let membership = tmpUser.membership;
        const response = await fetch(`${globalVariables.apiUrl}member/request?id=${tmpUser.id}`,{
            method: "GET",
        });
        const result = await response.json();
        if(result.success){
            membership = result.data.membership;
        }
        const memebershipType = memberBenefits.find(x => x.name.includes(membership));
        if(memebershipType){
            card.classList.add("card");
        
            const title = document.createElement("h2");
            title.textContent = memebershipType.name;
        
            const list = document.createElement("ul");
            memebershipType.benefits.forEach(benefit => {
                const listItem = document.createElement("li");
                listItem.textContent = benefit.name+' '+benefit.sub;
                list.appendChild(listItem);
            });
        
            card.appendChild(title);
            card.appendChild(list);
            container.appendChild(card);
        }else{
            const noMember = document.createElement("p");
            noMember.textContent = 'No user subscription found';
            container.appendChild(noMember);
        }
    }else{
        const noMember = document.createElement("p");
            noMember.textContent = 'No user subscription found';
            container.appendChild(noMember);
    }
}


createMembershipCard();