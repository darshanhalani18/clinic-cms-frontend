import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { logoutService } from "../../services/authService";
import Sidebar from "./Sidebar";

function Layout() {
  const { user, logoutAuth } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutService();
    logoutAuth();
    navigate("/login");
  };

  return (
    <div className="d-flex bg-light" style={{ minHeight: "100vh" }}>
      <Sidebar />

      <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
        <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 py-3 shadow-sm border-bottom">
          <div className="d-flex justify-content-between w-100 align-items-center">
            <span className="fw-semibold fs-5 text-dark">
              Welcome, {user?.name}{" "}
              <span className="badge bg-primary ms-2">{user?.role}</span>
            </span>

            <button
              className="btn btn-outline-danger btn-sm px-3 fw-bold"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </nav>

        <main className="container-fluid p-4 overflow-auto">
          <div className="bg-white p-4 rounded shadow-sm border">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;
