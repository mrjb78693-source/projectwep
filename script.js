const form = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

renderBookings();

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const club = document.getElementById("club").value;
    const day  = document.getElementById("day").value;
    const time = document.getElementById("time").value;

    if(name === "" || club === "" || day === "" || time === ""){
        alert("Please fill all fields");
        return;
    }

    const exists = bookings.some(
        b => b.club === club && b.day === day && b.time === time
    );

    if(exists){
        alert("This slot is already booked ❌");
        return;
    }

    bookings.push({ name, club, day, time });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    form.reset();
    renderBookings();
});

function renderBookings(){
    bookingList.innerHTML = "";

    bookings.forEach((b, index)=>{
        bookingList.innerHTML += `
            <li>
                ${b.name} | ${b.club} | ${b.day} | ${b.time}
                <button onclick="deleteBooking(${index})">X</button>
            </li>
        `;
    });
}

function deleteBooking(index){
    bookings.splice(index,1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    renderBookings();
}