import { useEffect, useState } from "react";
import { getMyReports } from "../../services/patientService";

function Reports() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getMyReports();
      setData(res);
    } catch (err) {
      setErrorMsg("Failed to load reports. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        My Medical Reports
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
          {data.map((r) => (
            <div key={r.id} className="col-md-6 mb-4">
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
                      {r.appointment?.appointmentDate?.split("T")[0]}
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
                      {r.appointment?.timeSlot}
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <h6
                    className="text-secondary mb-1 fw-bold text-uppercase"
                    style={{ fontSize: "0.85rem" }}
                  >
                    Diagnosis
                  </h6>
                  <p className="fs-6 fw-semibold mb-0 text-dark bg-white p-2 rounded border border-start-0 border-end-0 border-top-0 border-primary border-3">
                    {r.diagnosis}
                  </p>
                </div>

                <div className="mb-3">
                  <h6
                    className="text-secondary mb-1 fw-bold text-uppercase"
                    style={{ fontSize: "0.85rem" }}
                  >
                    Tests Recommended
                  </h6>
                  <p className="fs-6 mb-0 text-dark bg-white p-2 rounded shadow-sm border">
                    {r.testRecommended || "None"}
                  </p>
                </div>

                <div className="mt-auto pt-2">
                  <h6
                    className="text-secondary mb-1 fw-bold text-uppercase"
                    style={{ fontSize: "0.85rem" }}
                  >
                    Doctor's Remarks
                  </h6>
                  <p className="fst-italic mb-0 text-dark bg-white p-2 rounded shadow-sm border">
                    {r.remarks || "No additional remarks."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center mt-5 text-muted py-5 card border-0 shadow-sm">
          No reports found.
        </div>
      )}
    </div>
  );
}

export default Reports;
