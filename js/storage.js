

// Logged-in user and room
const currentUser = localStorage.getItem("cartshare_username");
const currentRoom = localStorage.getItem("cartshare_room");

// Storage key
const roomKey = "cartshare_" + currentRoom;

// Load room data
function getRoomData() {

    let room = localStorage.getItem(roomKey);

    if (!room) {

        room = {

            members: [],

            cart: [],

            activity: []

        };

        localStorage.setItem(
            roomKey,
            JSON.stringify(room)
        );

        return room;

    }

    return JSON.parse(room);

}

// Save room data
function saveRoomData(data) {

    localStorage.setItem(
        roomKey,
        JSON.stringify(data)
    );

}

// Add activity
function addActivity(message) {

    const room = getRoomData();

    const time = new Date().toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

    room.activity.unshift(

        "[" + time + "] " + message

    );

    // Keep last 50 logs

    if (room.activity.length > 50) {

        room.activity.pop();

    }

    saveRoomData(room);

}

// Add member
function addMember(name) {

    const room = getRoomData();

    if (!room.members.includes(name)) {

        room.members.push(name);

        addActivity(name + " joined the room.");

        saveRoomData(room);

    }

}

// Remove member
function removeMember(name) {

    const room = getRoomData();

    room.members = room.members.filter(

        member => member !== name

    );

    addActivity(name + " left the room.");

    saveRoomData(room);

}

// Add cart item
function addCartItem(item) {

    const room = getRoomData();

    room.cart.push(item);

    saveRoomData(room);

}

// Delete cart item
function deleteCartItem(index) {

    const room = getRoomData();

    if (index >= 0 && index < room.cart.length) {

        room.cart.splice(index, 1);

    }

    saveRoomData(room);

}

// Update quantity
function updateQuantity(index, qty) {

    const room = getRoomData();

    if (room.cart[index]) {

        room.cart[index].qty = qty;

    }

    saveRoomData(room);

}

// Calculate total
function calculateGrandTotal() {

    const room = getRoomData();

    let total = 0;

    room.cart.forEach(item => {

        total += item.qty * item.price;

    });

    return total;

}

// Clear room (optional)
function clearRoom() {

    localStorage.removeItem(roomKey);

}