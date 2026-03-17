import { useState } from "react";
import { createUser } from "../../services/adminService";
import { useNavigate } from "react-router-dom";

function UserForm() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "doctor",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);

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
      await createUser(data);
      navigate("/admin/users");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Error creating user. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0">
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">Create User</h3>

      {error && (
        <div className="alert alert-danger shadow-sm py-2">{error}</div>
      )}

      <div
        className="card shadow-sm border-0 bg-light p-4 rounded-3 border"
        style={{ maxWidth: "600px" }}
      >
        <form
          noValidate
          className={validated ? "was-validated" : ""}
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">
              Full Name
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter full name"
              required
              onChange={(e) => setData({ ...data, name: e.target.value })}
              disabled={loading}
            />
            <div className="invalid-feedback">Please provide a name.</div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold text-secondary">
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                required
                onChange={(e) => setData({ ...data, email: e.target.value })}
                disabled={loading}
              />
              <div className="invalid-feedback">
                Please provide a valid email.
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold text-secondary">
                Phone Number
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter phone number"
                required
                onChange={(e) => setData({ ...data, phone: e.target.value })}
                disabled={loading}
              />
              <div className="invalid-feedback">
                Please provide a phone number.
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              required
              onChange={(e) => setData({ ...data, password: e.target.value })}
              disabled={loading}
            />
            <div className="invalid-feedback">Please provide a password.</div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-secondary">
              Role
            </label>
            <select
              className="form-select"
              value={data.role}
              required
              onChange={(e) => setData({ ...data, role: e.target.value })}
              disabled={loading}
            >
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="patient">Patient</option>
            </select>
            <div className="invalid-feedback">Role is required.</div>
          </div>

          <button
            type="submit"
            className="btn btn-primary fw-bold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Creating...
              </>
            ) : (
              "Create User"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
