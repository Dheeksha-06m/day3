const addProfileBtn = document.getElementById("addProfileBtn");
const profileContainer = document.getElementById("profileContainer");

addProfileBtn.addEventListener("click", () => {
    const name = prompt("Enter Name:");
    const role = prompt("Enter Role:");

    if (name && role) {
        // Create profile card
        const card = document.createElement("div");
        card.className = "profile-card";
        card.innerHTML = `<h3>${name}</h3><p>${role}</p>`;

        // Create remove button
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove-btn";

        // Add delete functionality
        removeBtn.addEventListener("click", () => {
            card.remove();
        });

        // Add button to card
        card.appendChild(removeBtn);

        // Add card to container
        profileContainer.appendChild(card);
    } else {
        alert("Name and Role are required!");
    }
});
