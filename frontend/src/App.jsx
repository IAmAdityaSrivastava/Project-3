import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api";

function App() {
  const [authMessage, setAuthMessage] = useState("");

  const [employees, setEmployees] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    designation: "",
    joindate: "",
    salary: "",
    department: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  async function fetchEmployees() {
    try {
      const res = await fetch(`${API_URL}/employees`);
      const result = await res.json();
      if (res.ok) {
        setEmployees(result.data || []);
      }
    } catch (err) {
      setStatusMessage("Failed to connect to backend server.");
    }
  }

  async function handleAuth(type) {
    try {
      const res = await fetch(`${API_URL}/auth/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const result = await res.json();
      setAuthMessage(result.message);
    } catch (err) {
      setAuthMessage(`Error calling /auth/${type}`);
    }
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      ...formData,
      salary: Number(formData.salary),
    };

    try {
      const url = editingId
        ? `${API_URL}/employees/${editingId}`
        : `${API_URL}/employees`;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        setStatusMessage(result.message);
        resetForm();
        fetchEmployees();
      } else {
        setStatusMessage(result.message || "Operation failed.");
      }
    } catch (err) {
      setStatusMessage("Network error while saving employee.");
    }
  }

  function handleEdit(emp) {
    setEditingId(emp._id);
    setFormData({
      id: emp.id || "",
      name: emp.name || "",
      designation: emp.designation || "",
      joindate: emp.joindate ? emp.joindate.split("T")[0] : "",
      salary: emp.salary || "",
      department: emp.department || "",
    });
  }

  async function handleDelete(mongoId) {
    try {
      const res = await fetch(`${API_URL}/employees/${mongoId}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (res.ok) {
        setStatusMessage(result.message);
        fetchEmployees();
      } else {
        setStatusMessage(result.message || "Delete failed.");
      }
    } catch (err) {
      setStatusMessage("Network error while deleting employee.");
    }
  }

  function resetForm() {
    setEditingId(null);
    setFormData({
      id: "",
      name: "",
      designation: "",
      joindate: "",
      salary: "",
      department: "",
    });
  }

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      {}
      <div className="auth-bar">
        <button onClick={() => handleAuth("login")}>Test Login</button>
        <button onClick={() => handleAuth("register")}>Test Register</button>
        {authMessage && <span className="status">{authMessage}</span>}
      </div>

      {}
      <form className="emp-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
        <div className="grid">
          <input
            name="id"
            placeholder="Employee ID (e.g. EMP01)"
            value={formData.id}
            onChange={handleChange}
            required
          />
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleChange}
            required
          />
          <input
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            required
          />
          <input
            name="joindate"
            type="date"
            value={formData.joindate}
            onChange={handleChange}
            required
          />
          <input
            name="salary"
            type="number"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit">
            {editingId ? "Update Employee" : "Add Employee"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {statusMessage && <p className="status-banner">{statusMessage}</p>}

      {}
      <table>
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Department</th>
            <th>Join Date</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No employees found.
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.designation}</td>
                <td>{emp.department}</td>
                <td>
                  {emp.joindate
                    ? new Date(emp.joindate).toLocaleDateString()
                    : "-"}
                </td>
                <td>{emp.salary}</td>
                <td>
                  <button onClick={() => handleEdit(emp)}>Edit</button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(emp._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;