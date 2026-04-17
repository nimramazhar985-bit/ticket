function TicketPreview({ formData }) {
  return (
    <div className="card shadow p-4">
      <h4 className="text-center mb-3">🎫 Ticket Preview</h4>

      <div className="border p-3 rounded">
        <p>
          <strong>Passenger:</strong>{" "}
          {formData.passengerName || "________"}
        </p>

        <p>
          <strong>Destination:</strong> {formData.destination}
        </p>

        <p>
          <strong>VIP Meal:</strong>{" "}
          {formData.vipMeal ? "Yes 🍱" : "No"}
        </p>

        <hr />

        <p className="text-muted text-center">
          Daewoo Express Bus Service
        </p>
      </div>
    </div>
  );
}

export default TicketPreview;