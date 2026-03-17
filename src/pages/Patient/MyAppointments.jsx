import { useEffect, useState } from "react";
import { getMyAppointments } from "../../services/patientService";
import { Link } from "react-router-dom";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getMyAppointments();
      setAppointments(data);
    } catch (err) {
      setErrorMsg("Failed to load appointments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        My Appointments
      </h3>

      {errorMsg && (
        <div className="alert alert-danger shadow-sm py-2">{errorMsg}</div>
      )}

      {loading ? (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover table-striped mb-0 align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="px-4 py-3 border-0">Date</th>
                  <th className="px-4 py-3 border-0">Time Slot</th>
                  <th className="px-4 py-3 border-0">Status</th>
                  <th className="px-4 py-3 border-0">Token Number</th>
                  <th className="px-4 py-3 border-0 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length > 0 ? (
                  appointments.map((a) => (
                    <tr key={a.id}>
                      <td className="px-4">
                        {a.appointmentDate?.split("T")[0]}
                      </td>
                      <td className="px-4 fw-semibold text-secondary">
                        {a.timeSlot}
                      </td>
                      <td className="px-4">
                        <span
                          className={`badge text-capitalize ${a.status === "completed" || a.status === "done" ? "bg-success" : "bg-primary"}`}
                        >
                          {a.status}
                        </span>
                      </td>
                      <td className="px-4">
                        {a.queueEntry?.tokenNumber || "-"}
                      </td>
                      <td className="px-4 text-center">
                        <Link
                          to={`/appointments/${a.id}`}
                          className="btn btn-sm btn-outline-primary fw-semibold px-3"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">
                      No appointments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyAppointments;
