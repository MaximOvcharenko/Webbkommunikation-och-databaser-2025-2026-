const apiUrl = "https://docker-fastapi-ovcharem-prject1.2.rahtiapp.fi";

async function getRooms() {
    const res = await fetch(`${apiUrl}/rooms`);
    const rooms = await res.json();

    console.log(rooms)

    for (room of rooms) {
        document.getElementById("room-list").innerHTML += `
            <li>${room.room_number} - ${room.room_type} - ${room.price} €</li>
        `;
    }
    
}
getRooms();