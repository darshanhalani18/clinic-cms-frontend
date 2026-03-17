import { useState } from "react";
import { bookAppointment } from "../../services/patientService";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    appointmentDate: "",
    timeSlot: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setError("");
    setLoading(true);
    setValidated(true);

    try {
      await bookAppointment(data);
      navigate("/appointments");
    } catch (err) {
      setError(
        err?.response?.data?.message || "Booking failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0">
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        Book Appointment
      </h3>

      {error && (
        <div className="alert alert-danger shadow-sm py-2">{error}</div>
      )}

      <div
        className="card shadow-sm border-0 bg-light p-4 rounded-3 border"
        style={{ maxWidth: "500px" }}
      >
        <form
          noValidate
          className={validated ? "was-validated" : ""}
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">
              Date
            </label>
            <input
              type="date"
              className="form-control"
              required
              onChange={(e) =>
                setData({ ...data, appointmentDate: e.target.value })
              }
              disabled={loading}
            />
            <div className="invalid-feedback">
              Please select an appointment date.
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-secondary">
              Time Slot
            </label>
            <select
              className="form-select"
              required
              onChange={(e) => setData({ ...data, timeSlot: e.target.value })}
              disabled={loading}
            >
              <option value="">Select Time Slot</option>

              <option value="09:00-09:15">09:00-09:15</option>
              <option value="09:15-09:30">09:15-09:30</option>
              <option value="09:30-09:45">09:30-09:45</option>
              <option value="09:45-10:00">09:45-10:00</option>

              <option value="10:00-10:15">10:00-10:15</option>
              <option value="10:15-10:30">10:15-10:30</option>
              <option value="10:30-10:45">10:30-10:45</option>
              <option value="10:45-11:00">10:45-11:00</option>

              <option value="11:00-11:15">11:00-11:15</option>
              <option value="11:15-11:30">11:15-11:30</option>
              <option value="11:30-11:45">11:30-11:45</option>
              <option value="11:45-12:00">11:45-12:00</option>
            </select>
            <div className="invalid-feedback">Please select a time slot.</div>
          </div>

          <button
            type="submit"
            className="btn btn-primary fw-bold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Booking...
              </>
            ) : (
              "Book Appointment"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
