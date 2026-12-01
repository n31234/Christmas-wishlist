
// CHRISTMAS WISHLIST — separate saved data for each person

const starterGifts = [
    {
        name: "Gaming PC RAM",
        price: "$100",
        priority: "HIGH",
        image: "https://placehold.co/300x200?text=RAM",
        link: ""
    },
    {
        name: "New Gaming Headset",
        price: "$80",
        priority: "MEDIUM",
        image: "https://placehold.co/300x200?text=Headset",
        link: ""
    }
];

const people = {
    me: { name: "My", giftsKey: "wishlist_me_gifts", lockKey: "wishlist_me_locked", budgetKey: "wishlist_me_budget" },
    sybil: { name: "Sybil's", giftsKey: "wishlist_sybil_gifts", lockKey: "wishlist_sybil_locked", budgetKey: "wishlist_sybil_budget" },
    navy: { name: "Navy's", giftsKey: "wishlist_navy_gifts", lockKey: "wishlist_navy_locked", budgetKey: "wishlist_navy_budget" }
};

let activePerson = "me";
let gifts = [];
let isLocked = false;
let budget = 0;

function loadPerson(personId) {
    const person = people[personId];

    if (personId === "me" && localStorage.getItem(person.giftsKey) === null) {
        const oldGifts = localStorage.getItem("gifts");
        const startingList = oldGifts !== null ? JSON.parse(oldGifts) : starterGifts;
        localStorage.setItem(person.giftsKey, JSON.stringify(startingList));
    }

    if (personId === "me" && localStorage.getItem(person.lockKey) === null) {
        localStorage.setItem(
            person.lockKey,
            localStorage.getItem("wishlistLocked") === "true" ? "true" : "false"
        );
    }

    if (personId === "me" && localStorage.getItem(person.budgetKey) === null) {
        const oldBudget = localStorage.getItem("christmasBudget");
        if (oldBudget !== null) localStorage.setItem(person.budgetKey, oldBudget);
    }

    const savedGifts = localStorage.getItem(person.giftsKey);
    gifts = savedGifts ? JSON.parse(savedGifts) : [];

    // Add empty notes to older gifts without changing their other information.
    gifts.forEach(gift => {
        if (typeof gift.note !== "string") gift.note = "";
    });

    isLocked = localStorage.getItem(person.lockKey) === "true";
    budget = Number(localStorage.getItem(person.budgetKey)) || 0;
}

function saveGifts() {
    localStorage.setItem(people[activePerson].giftsKey, JSON.stringify(gifts));
}

function saveLock() {
    localStorage.setItem(people[activePerson].lockKey, String(isLocked));
}

function getGiftPrice(gift) {
    return parseFloat(String(gift.price).replace(/[^0-9.-]/g, "")) || 0;
}

const giftList = document.getElementById("gift-list");
const form = document.getElementById("gift-form");
const lockButton = document.getElementById("lock-button");
const totalElement = document.getElementById("wishlist-total");
const totalGiftsElement = document.getElementById("total-gifts");
const statsCostElement = document.getElementById("stats-cost");
const averagePriceElement = document.getElementById("average-price");
const highPriorityElement = document.getElementById("high-priority");

const budgetInput = document.getElementById("budget-input");
const saveBudgetButton = document.getElementById("save-budget");
const budgetTotal = document.getElementById("budget-total");
const budgetSpent = document.getElementById("budget-spent");
const budgetLeft = document.getElementById("budget-left");
const budgetProgress = document.getElementById("budget-progress");
const budgetMessage = document.getElementById("budget-message");
const suggestionList = document.getElementById("suggestion-list");

// Create the Edit Gift window.
const editOverlay = document.createElement("div");
editOverlay.style.cssText = `
    display:none;
    position:fixed;
    inset:0;
    background:rgba(0,0,0,0.65);
    z-index:9999;
    justify-content:center;
    align-items:center;
    padding:20px;
`;

const editPanel = document.createElement("div");
editPanel.style.cssText = `
    background:white;
    color:#263b2d;
    padding:24px;
    border-radius:12px;
    width:100%;
    max-width:450px;
    max-height:90vh;
    overflow-y:auto;
    display:flex;
    flex-direction:column;
    gap:12px;
`;

const editHeading = document.createElement("h2");
editHeading.textContent = "✏️ Edit Gift";

const editName = document.createElement("input");
editName.placeholder = "Gift name";
editName.required = true;

const editPrice = document.createElement("input");
editPrice.placeholder = "Price";
editPrice.required = true;

const editImage = document.createElement("input");
editImage.placeholder = "Image URL";

const editLink = document.createElement("input");
editLink.placeholder = "Product link";

const editPriority = document.createElement("select");
editPriority.innerHTML = `
    <option value="HIGH">High Priority</option>
    <option value="MEDIUM">Medium Priority</option>
    <option value="LOW">Low Priority</option>
`;

const noteLabel = document.createElement("label");
noteLabel.textContent = "📝 Note for Parents";

const editNote = document.createElement("textarea");
editNote.placeholder = "Explain why you want this gift...";
editNote.rows = 5;
editNote.maxLength = 1000;
editNote.style.resize = "vertical";

const saveEditButton = document.createElement("button");
saveEditButton.type = "button";
saveEditButton.textContent = "💾 Save Changes";

const cancelEditButton = document.createElement("button");
cancelEditButton.type = "button";
cancelEditButton.textContent = "Cancel";

editPanel.append(
    editHeading,
    editName,
    editPrice,
    editImage,
    editLink,
    editPriority,
    noteLabel,
    editNote,
    saveEditButton,
    cancelEditButton
);

editOverlay.appendChild(editPanel);
document.body.appendChild(editOverlay);

[
    editName, editPrice, editImage, editLink, editPriority, editNote
].forEach(element => {
    element.style.cssText += `
        width:100%;
        box-sizing:border-box;
        padding:11px;
        border:1px solid #ccc;
        border-radius:7px;
        font:inherit;
    `;
});

let editingGiftIndex = null;

function openEditGift(index) {
    if (isLocked) return;

    editingGiftIndex = index;
    const gift = gifts[index];

    editName.value = gift.name || "";
    editPrice.value = gift.price || "";
    editImage.value = gift.image || "";
    editLink.value = gift.link || "";
    editPriority.value = gift.priority || "MEDIUM";
    editNote.value = gift.note || "";

    editOverlay.style.display = "flex";
}

function closeEditGift() {
    editOverlay.style.display = "none";
    editingGiftIndex = null;
}

saveEditButton.addEventListener("click", () => {
    if (editingGiftIndex === null || isLocked) return;

    const name = editName.value.trim();
    const price = editPrice.value.trim();

    if (!name || !price) {
        alert("Please enter a gift name and price.");
        return;
    }

    const gift = gifts[editingGiftIndex];

    gift.name = name;
    gift.price = price;
    gift.image = editImage.value.trim();
    gift.link = editLink.value.trim();
    gift.priority = editPriority.value;
    gift.note = editNote.value.trim();

    saveGifts();
    closeEditGift();
    refreshCurrentPerson();
});

cancelEditButton.addEventListener("click", closeEditGift);

editOverlay.addEventListener("click", event => {
    if (event.target === editOverlay) closeEditGift();
});

function displayGifts() {
    giftList.innerHTML = "";

    const total = gifts.reduce((sum, gift) => sum + getGiftPrice(gift), 0);

    totalElement.textContent = "🎁 Total Wishlist Cost: $" + total.toFixed(2);
    totalGiftsElement.textContent = gifts.length;
    statsCostElement.textContent = "$" + total.toFixed(2);
    averagePriceElement.textContent =
        "$" + (gifts.length ? total / gifts.length : 0).toFixed(2);

    highPriorityElement.textContent =
        gifts.filter(gift => gift.priority === "HIGH").length;

    form.style.display = isLocked ? "none" : "flex";
    lockButton.textContent = isLocked
        ? "🔓 Unlock Wishlist"
        : "🔒 Finalize Wishlist";

    gifts.forEach((gift, index) => {
        const card = document.createElement("div");
        card.className = "gift-card";

        const img = document.createElement("img");
        img.src = gift.image || "https://placehold.co/300x200?text=Gift";
        img.alt = gift.name;
        img.onerror = () => {
            img.src = "https://placehold.co/300x200?text=Gift";
        };

        const name = document.createElement("h3");
        name.textContent = gift.name;

        const price = document.createElement("p");
        price.textContent = "Price: " + gift.price;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + gift.priority;

        card.append(img, name, price, priority);

        // Parents can always read notes, even when the wishlist is locked.
        const details = document.createElement("details");
        details.className = "parent-note";
        details.style.margin = "12px 0";

        const summary = document.createElement("summary");
        summary.textContent = "📝 Note for Parents";
        summary.style.cursor = "pointer";
        summary.style.fontWeight = "bold";

        const noteText = document.createElement("p");
        noteText.textContent = gift.note
            ? gift.note
            : "No note has been added for this gift.";

        noteText.style.whiteSpace = "pre-wrap";

        details.append(summary, noteText);
        card.appendChild(details);

        const actions = document.createElement("div");
        actions.className = "gift-actions";

        if (gift.link) {
            const productLink = document.createElement("a");
            productLink.href = gift.link;
            productLink.textContent = "🛒 View Product";
            productLink.target = "_blank";
            productLink.rel = "noopener noreferrer";
            actions.appendChild(productLink);
        }

        if (!isLocked) {
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "✏️ Edit Gift";
            editButton.addEventListener("click", () => openEditGift(index));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "🗑️ Remove Gift";

            deleteButton.addEventListener("click", () => {
                gifts.splice(index, 1);
                saveGifts();
                refreshCurrentPerson();
            });

            actions.append(editButton, deleteButton);
        }

        card.appendChild(actions);
        giftList.appendChild(card);
    });
}

function updateBudget() {
    const totalSpent = gifts.reduce((sum, gift) => sum + getGiftPrice(gift), 0);
    const remaining = budget - totalSpent;

    budgetTotal.textContent = "$" + budget.toFixed(2);
    budgetSpent.textContent = "$" + totalSpent.toFixed(2);
    budgetLeft.textContent = "$" + remaining.toFixed(2);

    const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
    budgetProgress.style.width = Math.min(percentage, 100) + "%";

    if (budget === 0) {
        budgetMessage.textContent = "Set your budget to get started!";
        budgetProgress.style.background = "#2dc653";
    } else if (remaining < 0) {
        budgetMessage.textContent = "⚠️ You're over budget!";
        budgetProgress.style.background = "#e63946";
    } else {
        budgetMessage.textContent = "🎄 You have money left to spend!";
        budgetProgress.style.background = "#2dc653";
    }

    showBudgetSuggestions();
}

function showBudgetSuggestions() {
    suggestionList.innerHTML = "";

    if (budget <= 0) {
        suggestionList.textContent = "Set a budget first!";
        return;
    }

    const priorityPoints = { HIGH: 100, MEDIUM: 10, LOW: 1 };

    const validGifts = gifts.map(gift => ({
        ...gift,
        numericPrice: getGiftPrice(gift),
        priorityScore: priorityPoints[gift.priority] || 1
    })).filter(gift => gift.numericPrice > 0).slice(0, 20);

    let bestCombination = [];
    let bestScore = -1;
    let bestTotal = 0;

    const totalCombinations = 1 << validGifts.length;

    for (let mask = 1; mask < totalCombinations; mask++) {
        let combination = [];
        let total = 0;
        let score = 0;

        for (let i = 0; i < validGifts.length; i++) {
            if (mask & (1 << i)) {
                const gift = validGifts[i];
                combination.push(gift);
                total += gift.numericPrice;
                score += gift.priorityScore;
            }
        }

        if (total <= budget && (
            score > bestScore || (score === bestScore && total > bestTotal)
        )) {
            bestScore = score;
            bestTotal = total;
            bestCombination = combination;
        }
    }

    if (!bestCombination.length) {
        suggestionList.textContent =
            "No combination of wishlist gifts fits your budget.";
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "🎄 Best combination for this budget!";
    suggestionList.appendChild(heading);

    bestCombination.forEach(gift => {
        const card = document.createElement("div");
        card.className = "suggestion-card";

        const name = document.createElement("h3");
        name.textContent = "🎁 " + gift.name;

        const price = document.createElement("p");
        price.className = "suggestion-price";
        price.textContent = "$" + gift.numericPrice.toFixed(2);

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + gift.priority;

        card.append(name, price, priority);
        suggestionList.appendChild(card);
    });

    const totalDisplay = document.createElement("h3");
    totalDisplay.textContent = "Total: $" + bestTotal.toFixed(2);

    const leftover = document.createElement("p");
    leftover.textContent =
        "💰 Money left: $" + (budget - bestTotal).toFixed(2);

    suggestionList.append(totalDisplay, leftover);
}

function refreshCurrentPerson() {
    displayGifts();
    updateBudget();
}

// Adding a gift stays exactly as before — no note field here.
form.addEventListener("submit", event => {
    event.preventDefault();
    if (isLocked) return;

    const newGift = {
        name: document.getElementById("gift-name").value.trim(),
        price: document.getElementById("gift-price").value.trim(),
        image: document.getElementById("gift-image").value.trim(),
        link: document.getElementById("gift-link").value.trim(),
        priority: document.getElementById("gift-priority").value,
        note: ""
    };

    gifts.push(newGift);
    saveGifts();
    refreshCurrentPerson();
    form.reset();
});

lockButton.addEventListener("click", () => {
    if (!isLocked) {
        if (confirm("Are you sure you want to finalize this wishlist?")) {
            isLocked = true;
            saveLock();
            closeEditGift();
            displayGifts();
        }
    } else {
        const password = prompt("Enter the password to unlock:");

        if (password === "1021") {
            isLocked = false;
            saveLock();
            displayGifts();
        } else if (password !== null) {
            alert("Incorrect password!");
        }
    }
});

saveBudgetButton.addEventListener("click", () => {
    const newBudget = Number(budgetInput.value);

    if (budgetInput.value.trim() === "" ||
        !Number.isFinite(newBudget) || newBudget < 0) {
        alert("Please enter a valid budget!");
        return;
    }

    budget = newBudget;
    localStorage.setItem(people[activePerson].budgetKey, String(budget));
    updateBudget();
});

budgetInput.addEventListener("input", () => {
    if (budgetInput.value.trim() === "") {
        budget = 0;
    } else {
        const newBudget = Number(budgetInput.value);
        if (Number.isFinite(newBudget) && newBudget >= 0) {
            budget = newBudget;
        }
    }

    updateBudget();
});

// Switch between people's wishlists.
document.querySelectorAll(".person-tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".person-tab").forEach(tab =>
            tab.classList.remove("active")
        );

        button.classList.add("active");
        closeEditGift();

        activePerson = button.dataset.person;
        loadPerson(activePerson);

        document.getElementById("page-title").textContent =
            activePerson === "me"
                ? "🎄 My Christmas Wishlist 🎄"
                : activePerson === "sybil"
                    ? "🎄 Sybil's Christmas Wishlist 🎄"
                    : "🎄 Navy's Christmas Wishlist 🎄";

        document.getElementById("page-subtitle").textContent =
            activePerson === "me"
                ? "All I want for Christmas!"
                : "Add your Christmas wishes here!";

        budgetInput.value = budget || "";
        refreshCurrentPerson();
    });
});

// Wishlist, Statistics, and Budget tabs.
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        tabButtons.forEach(tab => tab.classList.remove("active"));
        tabContents.forEach(tab => tab.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(button.dataset.tab + "-tab")
            .classList.add("active");
    });
});

// Christmas countdown.
function updateCountdown() {
    const christmas = new Date(2026, 11, 25, 0, 0, 0);
    const difference = christmas - new Date();
    const timer = document.getElementById("countdown-timer");

    if (difference <= 0) {
        timer.textContent = "🎄 Merry Christmas!";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    timer.textContent =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}

loadPerson(activePerson);
budgetInput.value = budget || "";
refreshCurrentPerson();
updateCountdown();
setInterval(updateCountdown, 1000);
