import { useEffect, useState } from "react";
import { getClinicInfo } from "../../services/adminService";

function ClinicInfo() {
  const [clinic, setClinic] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClinic();
  }, []);

  const fetchClinic = async () => {
    try {
      setLoading(true);
      const data = await getClinicInfo();
      setClinic(data);
    } catch (err) {
      setError("Failed to fetch clinic information.");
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

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        Clinic Information
      </h3>

      {error && (
        <div className="alert alert-danger shadow-sm py-2">{error}</div>
      )}

      {clinic && (
        <div className="row">
          <div className="col-md-6">
            <div className="card shadow-sm border-0 bg-light p-4 rounded-3 border">
              <div className="mb-4">
                <h6
                  className="text-secondary mb-1 fw-bold text-uppercase"
                  style={{ fontSize: "0.85rem" }}
                >
                  Clinic Name
                </h6>
                <p className="fs-5 fw-semibold mb-0 text-dark">{clinic.name}</p>
              </div>
              <div>
                <h6
                  className="text-secondary mb-1 fw-bold text-uppercase"
                  style={{ fontSize: "0.85rem" }}
                >
                  Clinic Code
                </h6>
                <p className="fs-5 fw-semibold mb-0 text-dark">
                  <span className="badge bg-secondary text-white">
                    {clinic.code}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClinicInfo;
