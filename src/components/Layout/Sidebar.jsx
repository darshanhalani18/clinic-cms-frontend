import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active bg-primary" : "text-white";
  };

  return (
    <div
      className="bg-dark text-white p-3 d-flex flex-column shadow"
      style={{ width: "260px", minHeight: "100vh", flexShrink: 0 }}
    >
      <h4 className="mb-4 text-center fw-bold text-uppercase border-bottom pb-3 mt-2">
        Clinic CMS
      </h4>

      <ul className="nav nav-pills flex-column mb-auto gap-1">
        <li className="nav-item">
          <Link className={`nav-link ${isActive("/")}`} to="/">
            Dashboard
          </Link>
        </li>

        {user?.role === "admin" && (
          <>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/admin/users")}`}
                to="/admin/users"
              >
                Manage Users
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/admin/clinic")}`}
                to="/admin/clinic"
              >
                Clinic Info
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/admin/create-user")}`}
                to="/admin/create-user"
              >
                Create User
              </Link>
            </li>
          </>
        )}

        {user?.role === "patient" && (
          <>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/appointments")}`}
                to="/appointments"
              >
                My Appointments
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/prescriptions")}`}
                to="/prescriptions"
              >
                Prescriptions
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/reports")}`}
                to="/reports"
              >
                Reports
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/appointments/book")}`}
                to="/appointments/book"
              >
                Book Appointment
              </Link>
            </li>
          </>
        )}

        {user?.role === "doctor" && (
          <li className="nav-item">
            <Link
              className={`nav-link ${isActive("/doctor/queue")}`}
              to="/doctor/queue"
            >
              Today Queue
            </Link>
          </li>
        )}

        {user?.role === "receptionist" && (
          <li className="nav-item">
            <Link className={`nav-link ${isActive("/queue")}`} to="/queue">
              Daily Queue
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

export default Sidebar;
