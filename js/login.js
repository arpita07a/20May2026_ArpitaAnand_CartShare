

const usernameInput = document.getElementById("username");
const roomCodeInput = document.getElementById("roomCode");

const createBtn = document.getElementById("createRoom");
const joinBtn = document.getElementById("joinRoom");



function generateRoomCode() {

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let code = "";

    for (let i = 0; i < 6; i++) {

        code += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );

    }

    return code;

}



function saveSession(username, roomCode) {

    localStorage.setItem("cartshare_username", username);

    localStorage.setItem("cartshare_room", roomCode);

}



function initializeRoom(roomCode, username) {

    const roomKey = "cartshare_" + roomCode;

    if (!localStorage.getItem(roomKey)) {

        const roomData = {

            members: [username],

            cart: [],

            activity: [
                username + " created the room."
            ]

        };

        localStorage.setItem(
            roomKey,
            JSON.stringify(roomData)
        );

    }

}



function joinRoom(roomCode, username) {

    const roomKey = "cartshare_" + roomCode;

    const room = localStorage.getItem(roomKey);

    if (!room) {

        alert("Room does not exist!");

        return false;

    }

    const roomData = JSON.parse(room);

    if (!roomData.members.includes(username)) {

        roomData.members.push(username);

        roomData.activity.push(
            username + " joined the room."
        );

    }

    localStorage.setItem(
        roomKey,
        JSON.stringify(roomData)
    );

    return true;

}



createBtn.addEventListener("click", function () {

    const username = usernameInput.value.trim();

    if (username === "") {

        alert("Please enter your name.");

        return;

    }

    const roomCode = generateRoomCode();

    initializeRoom(roomCode, username);

    saveSession(username, roomCode);

    window.location.href = "room.html";

});



joinBtn.addEventListener("click", function () {

    const username = usernameInput.value.trim();

    const roomCode = roomCodeInput.value
        .trim()
        .toUpperCase();

    if (username === "") {

        alert("Please enter your name.");

        return;

    }

    if (roomCode === "") {

        alert("Please enter a Room Code.");

        return;

    }

    if (joinRoom(roomCode, username)) {

        saveSession(username, roomCode);

        window.location.href = "room.html";

    }

});



document.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        if (roomCodeInput.value.trim() === "") {

            createBtn.click();

        } else {

            joinBtn.click();

        }

    }

});