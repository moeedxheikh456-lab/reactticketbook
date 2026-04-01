import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    passengerName: "",
    from: "Lahore",
    to: "Karachi",
    vipMeal: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const isDisabled = form.passengerName.trim() === "";

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">

          {/* FORM */}
          <div className="card shadow mb-4">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Daewoo Express Booking</h4>
            </div>

            <div className="card-body">

              {/* Name */}
              <div className="mb-3">
                <label className="form-label">Passenger Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="passengerName"
                  value={form.passengerName}
                  onChange={handleChange}
                />
              </div>

              {/* FROM */}
              <div className="mb-3">
                <label className="form-label">From (Kid se)</label>
                <select
                  className="form-select"
                  name="from"
                  value={form.from}
                  onChange={handleChange}
                >
                  <option>Lahore</option>
                  <option>Karachi</option>
                  <option>Islamabad</option>
                </select>
              </div>

              {/* TO */}
              <div className="mb-3">
                <label className="form-label">To (Kidhar jana hai)</label>
                <select
                  className="form-select"
                  name="to"
                  value={form.to}
                  onChange={handleChange}
                >
                  <option>Lahore</option>
                  <option>Karachi</option>
                  <option>Islamabad</option>
                </select>
              </div>

              {/* VIP */}
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  className="form-check-input"
                  name="vipMeal"
                  checked={form.vipMeal}
                  onChange={handleChange}
                />
                <label className="form-check-label">
                  Need VIP Meal
                </label>
              </div>

              <button
                className="btn btn-success w-100"
                disabled={isDisabled}
              >
                Confirm Booking
              </button>

            </div>
          </div>

          {/* TICKET */}
          <div className="ticket">
            <h5 className="text-center mb-3">🎫 Live Ticket Preview</h5>

            <div className="ticket-row">
              <span>Name:</span>
              <strong>{form.passengerName || "—"}</strong>
            </div>

            <div className="ticket-row">
              <span>From:</span>
              <strong>{form.from}</strong>
            </div>

            <div className="ticket-row">
              <span>To:</span>
              <strong>{form.to}</strong>
            </div>

            <div className="ticket-row">
              <span>VIP Meal:</span>
              <strong>{form.vipMeal ? "Yes" : "No"}</strong>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}