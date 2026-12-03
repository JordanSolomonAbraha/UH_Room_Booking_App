// All communication with the Express backend happens here.
async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}
async function getRooms() { return request("/api/rooms"); }
async function getRoomById(id) { return request(`/api/rooms/${encodeURIComponent(id)}`); }
async function getBookings() { return request("/api/bookings"); }
async function createBooking(bookingData) {
  return request("/api/bookings", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData)
  });
}
async function deleteBooking(id) {
  return request(`/api/bookings/${encodeURIComponent(id)}`, { method: "DELETE" });
}
