import { useState } from "react";
import { loginService } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);
  const navigate = useNavigate();
  const { loginAuth } = useAuth();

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
      const response = await loginService(data);

      if (response.token) {
        loginAuth(response.user);
        navigate("/");
      } else {
        setError("Login failed. Please check your credentials.");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message || "Invalid credentials or server error.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <div className="card-body">
              <h3 className="text-center mb-4 fw-bold text-primary">
                Clinic CMS
              </h3>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <form
                noValidate
                className={validated ? "was-validated" : ""}
                onSubmit={handleSubmit}
              >
                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg bg-light"
                    placeholder="Enter email"
                    required
                    onChange={(e) =>
                      setData({ ...data, email: e.target.value })
                    }
                    disabled={loading}
                  />
                  <div className="invalid-feedback">
                    Please provide a valid email.
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold text-secondary">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg bg-light"
                    placeholder="Enter password"
                    required
                    onChange={(e) =>
                      setData({ ...data, password: e.target.value })
                    }
                    disabled={loading}
                  />
                  <div className="invalid-feedback">Password is required.</div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 fw-bold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
