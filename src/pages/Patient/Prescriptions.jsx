import { useEffect, useState } from "react";
import { getMyPrescriptions } from "../../services/patientService";

function Prescriptions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getMyPrescriptions();
      setData(res);
    } catch (err) {
      setErrorMsg("Failed to load prescriptions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        My Prescriptions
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
      ) : data.length > 0 ? (
        <div className="row">
          {data.map((p) => (
            <div key={p.id} className="col-md-6 mb-4">
              <div className="card shadow-sm border-0 bg-light p-4 rounded-3 h-100">
                <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
                  <div>
                    <h6
                      className="text-secondary mb-0 fw-bold text-uppercase"
                      style={{ fontSize: "0.80rem" }}
                    >
                      Date
                    </h6>
                    <span className="fw-semibold text-dark">
                      {p.appointment?.appointmentDate?.split("T")[0]}
                    </span>
                  </div>
                  <div className="text-end">
                    <h6
                      className="text-secondary mb-0 fw-bold text-uppercase"
                      style={{ fontSize: "0.80rem" }}
                    >
                      Time Slot
                    </h6>
                    <span className="fw-semibold text-dark">
                      {p.appointment?.timeSlot}
                    </span>
                  </div>
                </div>

                <h6 className="fw-bold mt-2 mb-3 text-primary">Medicines</h6>
                {p.medicines?.map((m, index) => (
                  <div
                    key={index}
                    className="mb-3 ps-3 border-start border-3 border-primary bg-white p-2 rounded shadow-sm"
                  >
                    <div className="fw-bold text-dark">{m.name}</div>
                    <div className="small text-secondary">
                      <span className="me-3">
                        <i className="bi bi-capsule"></i> Dose: {m.dosage}
                      </span>
                      <span>
                        <i className="bi bi-clock"></i> Duration: {m.duration}
                      </span>
                    </div>
                  </div>
                ))}

                <div className="mt-auto pt-3">
                  <h6
                    className="text-secondary mb-1 fw-bold text-uppercase"
                    style={{ fontSize: "0.85rem" }}
                  >
                    Doctor Notes:
                  </h6>
                  <p className="fst-italic mb-0 text-dark bg-white p-2 rounded shadow-sm border">
                    {p.notes || "No additional notes."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center mt-5 text-muted py-5 card border-0 shadow-sm">
          No prescriptions found.
        </div>
      )}
    </div>
  );
}

export default Prescriptions;
