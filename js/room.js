

// Logged-in user and room
const user = localStorage.getItem("cartshare_username");
const room = localStorage.getItem("cartshare_room");

// Redirect if session doesn't exist
if (!user || !room) {
    alert("Session expired. Please login again.");
    window.location.href = "index.html";
}

// Display user and room
document.getElementById("displayUser").textContent = user;
document.getElementById("displayRoom").textContent = room;

// Form Elements
const itemForm = document.getElementById("itemForm");
const itemName = document.getElementById("itemName");
const itemQty = document.getElementById("itemQty");
const itemPrice = document.getElementById("itemPrice");

const cartBody = document.getElementById("cartBody");
const memberList = document.getElementById("memberList");
const activityLog = document.getElementById("activityLog");
const grandTotal = document.getElementById("grandTotal");

// Load Members
function loadMembers() {

    const roomData = getRoomData();

    memberList.innerHTML = "";

    roomData.members.forEach(member => {

        const li = document.createElement("li");

        li.className = "list-group-item";

        if (member === user) {

            li.innerHTML =
                "<strong>" + member + " (You)</strong>";

        } else {

            li.textContent = member;

        }

        memberList.appendChild(li);

    });

}

// Load Activity
function loadActivity() {

    const roomData = getRoomData();

    activityLog.innerHTML = "";

    if (roomData.activity.length === 0) {

        activityLog.innerHTML =
            "<p class='text-muted'>No activity yet.</p>";

        return;

    }

    roomData.activity.forEach(log => {

        const div = document.createElement("div");

        div.className = "activity-item";

        div.textContent = log;

        activityLog.appendChild(div);

    });

}

// Load Cart
function loadCart() {

    const roomData = getRoomData();

    cartBody.innerHTML = "";

    if (roomData.cart.length === 0) {

        cartBody.innerHTML =

        `<tr>
            <td colspan="7" class="text-center text-muted">
                No items in cart.
            </td>
        </tr>`;

        updateTotal();

        return;

    }

    roomData.cart.forEach((item, index) => {

        const total = item.qty * item.price;

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${index + 1}</td>

            <td>${item.name}</td>

            <td>

                <input
                    type="number"
                    min="1"
                    value="${item.qty}"
                    class="form-control quantity-input"
                    data-index="${index}">

            </td>

            <td>₹${item.price}</td>

            <td>₹${total}</td>

            <td>${item.addedBy}</td>

            <td>

                <button
                    class="btn btn-danger btn-sm delete-btn"
                    data-index="${index}">

                    Delete

                </button>

            </td>

        `;

        cartBody.appendChild(row);

    });

    updateTotal();

}

// Update Grand Total
function updateTotal() {

    grandTotal.textContent = calculateGrandTotal();

}

// Add Current User if Missing
addMember(user);

// Initial Load
loadMembers();
loadActivity();
loadCart();
// Add Item
itemForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = itemName.value.trim();
    const qty = parseInt(itemQty.value);
    const price = parseFloat(itemPrice.value);

    if (name === "" || qty <= 0 || price <= 0) {

        alert("Please enter valid item details.");

        return;

    }

    const item = {

        name: name,

        qty: qty,

        price: price,

        addedBy: user

    };

    addCartItem(item);

    addActivity(
        user +
        " added " +
        qty +
        " × " +
        name
    );

    broadcastUpdate();

    loadCart();
    loadActivity();

    itemForm.reset();

    itemQty.value = 1;

});

// Delete Item
cartBody.addEventListener("click", function (e) {

    if (!e.target.classList.contains("delete-btn")) {

        return;

    }

    const index = parseInt(
        e.target.dataset.index
    );

    const roomData = getRoomData();

    const removedItem = roomData.cart[index];

    deleteCartItem(index);

    addActivity(
        user +
        " removed " +
        removedItem.name
    );

    broadcastUpdate();

    loadCart();
    loadActivity();

});

// Update Quantity
cartBody.addEventListener("change", function (e) {

    if (!e.target.classList.contains("quantity-input")) {

        return;

    }

    const index = parseInt(
        e.target.dataset.index
    );

    let qty = parseInt(e.target.value);

    if (qty < 1 || isNaN(qty)) {

        qty = 1;

        e.target.value = 1;

    }

    updateQuantity(index, qty);

    const roomData = getRoomData();

    addActivity(

        user +

        " changed quantity of " +

        roomData.cart[index].name +

        " to " +

        qty

    );

    broadcastUpdate();

    loadCart();
    loadActivity();

});

// Generate Receipt
document
.getElementById("receiptBtn")
.addEventListener("click", function () {

    window.location.href = "receipt.html";

});

// Leave Room
document
.getElementById("leaveRoom")
.addEventListener("click", function () {

    if (!confirm("Leave this room?")) {

        return;

    }

    removeMember(user);

    broadcastUpdate();

    localStorage.removeItem("cartshare_username");

    localStorage.removeItem("cartshare_room");

    window.location.href = "index.html";

});

// Refresh when tab becomes active
window.addEventListener("focus", function () {

    loadMembers();

    loadCart();

    loadActivity();

    updateTotal();

});

// Optional keyboard shortcut
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        itemForm.reset();

        itemQty.value = 1;

    }

});

// Keep UI refreshed
setInterval(function () {

    loadMembers();

    loadCart();

    loadActivity();

    updateTotal();

}, 5000);