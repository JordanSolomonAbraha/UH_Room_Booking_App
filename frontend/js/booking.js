async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  try {
    const rooms = await getRooms();
    rooms.forEach(room => {
      const option = document.createElement("option");
      option.value = room.id;
      option.textContent = room.name;
      select.appendChild(option);
    });
  } catch (error) {
    showStatus("Unable to load rooms. " + error.message, "error");
  }
}
function showStatus(message, type) {
  const status = document.getElementById("form-status");
  status.textContent = message;
  status.className = "status-message " + type;
}
async function handleBookingSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const bookingData = Object.fromEntries(new FormData(form));
  if (bookingData.endTime <= bookingData.startTime) {
    showStatus("End time must be after start time.", "error");
    return;
  }
  const button = form.querySelector("button");
  button.disabled = true;
  try {
    await createBooking(bookingData);
    showStatus("Booking submitted successfully! View it under My Bookings.", "success");
    form.reset();
  } catch (error) {
    showStatus(error.message, "error");
  } finally {
    button.disabled = false;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document.getElementById("booking-form").addEventListener("submit", handleBookingSubmit);
});
