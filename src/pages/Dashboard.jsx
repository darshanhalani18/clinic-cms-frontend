import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">Dashboard</h3>

      <div className="card shadow-sm border-0 bg-light p-4 rounded-3 border">
        <div className="row">
          <div className="col-md-6 mb-4">
            <h6
              className="text-secondary mb-1 fw-bold text-uppercase"
              style={{ fontSize: "0.85rem" }}
            >
              Name
            </h6>
            <p className="fs-5 fw-semibold mb-0 text-dark">
              {user?.name || "N/A"}
            </p>
          </div>
          <div className="col-md-6 mb-4">
            <h6
              className="text-secondary mb-1 fw-bold text-uppercase"
              style={{ fontSize: "0.85rem" }}
            >
              Email
            </h6>
            <p className="fs-5 fw-semibold mb-0 text-dark">
              {user?.email || "N/A"}
            </p>
          </div>
          <div className="col-md-6 mb-4 mb-md-0">
            <h6
              className="text-secondary mb-1 fw-bold text-uppercase"
              style={{ fontSize: "0.85rem" }}
            >
              Role
            </h6>
            <p className="fs-5 fw-semibold mb-0 text-dark text-capitalize">
              <span className="badge bg-info text-dark">
                {user?.role || "N/A"}
              </span>
            </p>
          </div>
          <div className="col-md-6">
            <h6
              className="text-secondary mb-1 fw-bold text-uppercase"
              style={{ fontSize: "0.85rem" }}
            >
              Clinic Name
            </h6>
            <p className="fs-5 fw-semibold mb-0 text-dark">
              {user?.clinicName || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
