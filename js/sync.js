

// Whenever localStorage changes,
// automatically refresh the UI.

window.addEventListener("storage", function (event) {

    // Ignore unrelated keys

    if (event.key !== roomKey) {

        return;

    }

    // Refresh page elements

    if (typeof loadMembers === "function") {

        loadMembers();

    }

    if (typeof loadCart === "function") {

        loadCart();

    }

    if (typeof loadActivity === "function") {

        loadActivity();

    }

    if (typeof updateTotal === "function") {

        updateTotal();

    }

});

// Broadcast update manually

function broadcastUpdate() {

    const room = getRoomData();

    saveRoomData(room);

}

// Refresh every few seconds as a backup

setInterval(function () {

    if (typeof loadMembers === "function") {

        loadMembers();

    }

    if (typeof loadCart === "function") {

        loadCart();

    }

    if (typeof loadActivity === "function") {

        loadActivity();

    }

    if (typeof updateTotal === "function") {

        updateTotal();

    }

}, 3000);