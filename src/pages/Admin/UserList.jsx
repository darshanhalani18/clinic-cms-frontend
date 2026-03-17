import { useEffect, useState } from "react";
import { getUsers } from "../../services/adminService";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        Users Directory
      </h3>

      {error && (
        <div className="alert alert-danger shadow-sm py-2">{error}</div>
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
                  <th className="px-4 py-3 border-0">Name</th>
                  <th className="px-4 py-3 border-0">Email</th>
                  <th className="px-4 py-3 border-0">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u.id}>
                      <td className="px-4">{u.name}</td>
                      <td className="px-4 text-secondary">{u.email}</td>
                      <td className="px-4">
                        <span className="badge bg-info text-dark text-capitalize">
                          {u.role}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center py-5 text-muted">
                      No users found.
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

export default UserList;
