async function renderBookings() {
  const container = document.getElementById("bookings-list");
  try {
    const [bookings, rooms] = await Promise.all([getBookings(), getRooms()]);
    container.replaceChildren();
    if (!bookings.length) {
      container.textContent = "No bookings yet. Visit Book a Room to make a reservation.";
      return;
    }
    bookings.forEach(booking => {
      const item = document.createElement("div");
      item.className = "booking-item";
      const details = document.createElement("div");
      const heading = document.createElement("h3");
      const room = rooms.find(r => r.id === booking.roomId);
      heading.textContent = room ? room.name : booking.roomId;
      details.appendChild(heading);
      ["Club: " + booking.clubName, "Date: " + booking.date, "Time: " + booking.startTime + " - " + booking.endTime, "Purpose: " + (booking.purpose || "Not provided")].forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        details.appendChild(p);
      });
      const button = document.createElement("button");
      button.textContent = "Cancel";
      button.dataset.id = booking.id;
      button.addEventListener("click", () => handleCancelClick(booking.id));
      item.append(details, button);
      container.appendChild(item);
    });
  } catch (error) {
    container.textContent = "Unable to load bookings: " + error.message;
  }
}
async function handleCancelClick(bookingId) {
  if (!confirm("Cancel this booking?")) return;
  try {
    await deleteBooking(bookingId);
    await renderBookings();
  } catch (error) {
    alert(error.message);
  }
}
document.addEventListener("DOMContentLoaded", renderBookings);
