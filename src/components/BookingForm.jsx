function BookingForm({ formData, setFormData }) {
  // handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div className="card p-4 mb-4 shadow">
      <h4>Book Your Ticket</h4>

      {/* Passenger Name */}
      <div className="mb-3">
        <label className="form-label">Passenger Name</label>
        <input
          type="text"
          name="passengerName"
          className="form-control"
          value={formData.passengerName}
          onChange={handleChange}
        />
      </div>

      {/* Destination */}
      <div className="mb-3">
        <label className="form-label">Destination</label>
        <select
          name="destination"
          className="form-select"
          value={formData.destination}
          onChange={handleChange}
        >
          <option value="Lahore">Lahore</option>
          <option value="Karachi">Karachi</option>
          <option value="Islamabad">Islamabad</option>
        </select>
      </div>

      {/* VIP Meal */}
      <div className="form-check mb-3">
        <input
          type="checkbox"
          name="vipMeal"
          className="form-check-input"
          checked={formData.vipMeal}
          onChange={handleChange}
        />
        <label className="form-check-label">Need VIP Meal?</label>
      </div>

      {/* Button */}
      <button
        className="btn btn-primary"
        disabled={formData.passengerName.trim() === ""}
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default BookingForm;