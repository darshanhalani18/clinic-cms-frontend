import { useEffect, useState } from "react";
import { getQueue, updateQueueStatus } from "../../services/queueService";

function QueuePage() {
  const [date, setDate] = useState("");
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
    fetchQueue(today);
  }, []);

  const fetchQueue = async (selectedDate) => {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await getQueue(selectedDate);
      setQueue(data);
    } catch (err) {
      setErrorMsg("Failed to load queue. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateQueueStatus(id, status);
      setSuccessMsg(`Patient status updated to ${status}.`);
      fetchQueue(date);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">Daily Queue</h3>

      {errorMsg && (
        <div className="alert alert-danger shadow-sm py-2">{errorMsg}</div>
      )}
      {successMsg && (
        <div className="alert alert-success shadow-sm py-2">{successMsg}</div>
      )}

      <div className="card shadow-sm border-0 bg-light p-3 mb-4 rounded-3">
        <div className="row align-items-center">
          <div className="col-md-auto">
            <label className="form-label fw-semibold text-secondary mb-0">
              Select Date:
            </label>
          </div>
          <div className="col-md-4">
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                fetchQueue(e.target.value);
              }}
              disabled={loading}
            />
          </div>
        </div>
      </div>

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
                  <th className="px-4 py-3 border-0">Token</th>
                  <th className="px-4 py-3 border-0">Patient</th>
                  <th className="px-4 py-3 border-0">Phone</th>
                  <th className="px-4 py-3 border-0">Time Slot</th>
                  <th className="px-4 py-3 border-0">Status</th>
                  <th className="px-4 py-3 border-0 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.length > 0 ? (
                  queue.map((q) => (
                    <tr key={q.id}>
                      <td className="px-4 fw-bold">{q.tokenNumber}</td>
                      <td className="px-4">{q.appointment?.patient?.name}</td>
                      <td className="px-4 text-secondary">
                        {q.appointment?.patient?.phone}
                      </td>
                      <td className="px-4">{q.appointment?.timeSlot}</td>
                      <td className="px-4">
                        <span
                          className={`badge text-capitalize ${q.status === "in_progress" ? "bg-primary" : q.status === "done" ? "bg-success" : "bg-warning text-dark"}`}
                        >
                          {q.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-4 text-center">
                        {q.status === "waiting" && (
                          <div className="d-flex justify-content-center gap-2">
                            <button
                              className="btn btn-sm btn-primary fw-semibold px-3"
                              onClick={() =>
                                handleStatusUpdate(q.id, "in-progress")
                              }
                            >
                              Start
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger fw-semibold px-3"
                              onClick={() =>
                                handleStatusUpdate(q.id, "skipped")
                              }
                            >
                              Skip
                            </button>
                          </div>
                        )}

                        {q.status === "in_progress" && (
                          <button
                            className="btn btn-sm btn-success fw-semibold px-4"
                            onClick={() => handleStatusUpdate(q.id, "done")}
                          >
                            Done
                          </button>
                        )}

                        {(q.status === "done" || q.status === "skipped") && (
                          <span className="text-muted fst-italic small">
                            No actions
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted">
                      No patients found for the selected date.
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

export default QueuePage;
