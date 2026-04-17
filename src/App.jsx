import { useState } from "react";
import BookingForm from "./components/BookingForm";
import TicketPreview from "./components/TicketPreview";

function App() {
  const [formData, setFormData] = useState({
    passengerName: "",
    destination: "Lahore",
    vipMeal: false,
  });

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Daewoo Bus Booking</h2>

      <BookingForm formData={formData} setFormData={setFormData} />

      <TicketPreview formData={formData} />
    </div>
  );
}

export default App;