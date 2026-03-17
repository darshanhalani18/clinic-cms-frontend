import { useEffect, useState } from "react";
import { getAppointmentDetails } from "../../services/patientService";
import { useParams, Link } from "react-router-dom";

function AppointmentDetails() {
  const { id } = useParams();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      const data = await getAppointmentDetails(id);
      setAppointment(data);
    } catch (err) {
      setErrorMsg("Failed to load appointment details.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger shadow-sm">{errorMsg}</div>
        <Link to="/appointments" className="btn btn-outline-primary mt-2">
          Back to Appointments
        </Link>
      </div>
    );
  }

  if (!appointment) return null;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
        <h3 className="fw-bold text-dark mb-0">Appointment Details</h3>
        <Link to="/appointments" className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-arrow-left me-1"></i> Back
        </Link>
      </div>

      <div className="row g-4">
        {/* Main Details Card */}
        <div className="col-12 col-lg-5">
          <div className="card shadow-sm border-0 bg-light p-4 rounded-3 h-100">
            <h5 className="fw-bold border-bottom pb-2 mb-3 text-primary">
              General Info
            </h5>

            <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
              <span className="text-secondary fw-semibold">Status:</span>
              <span
                className={`badge text-capitalize fs-6 ${appointment.status === "completed" || appointment.status === "done" ? "bg-success" : "bg-primary"}`}
              >
                {appointment.status.replace("_", " ")}
              </span>
            </div>

            <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
              <span className="text-secondary fw-semibold">Date:</span>
              <span className="fw-bold text-dark">
                {appointment.appointmentDate?.split("T")[0]}
              </span>
            </div>

            <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
              <span className="text-secondary fw-semibold">Time Slot:</span>
              <span className="fw-bold text-dark">{appointment.timeSlot}</span>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-secondary fw-semibold">Token Number:</span>
              <span className="fw-bold fs-5 text-dark">
                {appointment.queueEntry?.tokenNumber || "N/A"}
              </span>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-7">
          <div className="d-flex flex-column gap-4 h-100">
            {appointment.prescription ? (
              <div className="card shadow-sm border-0 bg-white p-4 rounded-3">
                <h5 className="fw-bold border-bottom pb-2 mb-3 text-success">
                  Prescription
                </h5>
                <p className="mb-0 text-dark fst-italic p-3 bg-light rounded border">
                  {appointment.prescription.notes}
                </p>
              </div>
            ) : (
              <div className="card shadow-sm border-0 bg-white p-4 rounded-3 text-center text-muted">
                No prescription available yet.
              </div>
            )}

            {appointment.report ? (
              <div className="card shadow-sm border-0 bg-white p-4 rounded-3">
                <h5 className="fw-bold border-bottom pb-2 mb-3 text-info">
                  Medical Report
                </h5>
                <p className="mb-0 text-dark p-3 bg-light rounded border">
                  <strong>Diagnosis:</strong>
                  <br />
                  {appointment.report.diagnosis}
                </p>
              </div>
            ) : (
              <div className="card shadow-sm border-0 bg-white p-4 rounded-3 text-center text-muted flex-grow-1">
                No medical report available yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentDetails;
