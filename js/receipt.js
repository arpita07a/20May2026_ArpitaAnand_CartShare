

const roomCode = localStorage.getItem("cartshare_room");

if (!roomCode) {
    alert("No room found.");
    window.location.href = "index.html";
}

const roomData = JSON.parse(
    localStorage.getItem("cartshare_" + roomCode)
);

document.getElementById("receiptRoom").textContent = roomCode;

document.getElementById("receiptDate").textContent =
    new Date().toLocaleString();

const receiptBody = document.getElementById("receiptBody");

let grandTotal = 0;

roomData.cart.forEach((item, index) => {

    const total = item.qty * item.price;

    grandTotal += total;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.qty}</td>
        <td>₹${item.price}</td>
        <td>₹${total}</td>
        <td>${item.addedBy}</td>
    `;

    receiptBody.appendChild(row);

});

document.getElementById("receiptTotal").textContent = grandTotal;

const memberList = document.getElementById("receiptMembers");

roomData.members.forEach(member => {

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.textContent = member;

    memberList.appendChild(li);

});

const activityList = document.getElementById("receiptActivity");

roomData.activity.forEach(activity => {

    const li = document.createElement("li");

    li.className = "list-group-item";

    li.textContent = activity;

    activityList.appendChild(li);

});