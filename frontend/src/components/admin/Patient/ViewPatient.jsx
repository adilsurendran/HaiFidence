import React, { useEffect, useState } from "react";
import "./ViewPatient.css";
import api from "../../../api";

function ViewPatient() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------------------------
  // Fetch all patients
  // ---------------------------
  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/viewall/patients"); // backend route
      console.log(res);
      
      setPatients(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load patients");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ---------------------------
  // Search filter
  // ---------------------------
  const filteredPatients = patients.filter((p) =>
    `${p.name} ${p.email} ${p.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const updateStatus = async (loginId, status) => {
  if (!window.confirm(`Are you sure you want to ${status}?`)) return;

  try {
    await api.put(`/admin/patient/status/${loginId}`, { status });
    fetchPatients(); // refresh list
  } catch (err) {
    console.error(err);
    alert("Action failed");
  }
};


  return (
    <div className="patient-page">
      {/* Header */}
      <div className="patient-header">
        <div>
          <h2>All Patients</h2>
          <p>Manage and view registered patients</p>
        </div>

        <input
          type="text"
          placeholder="Search by name, email, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Content */}
      <div className="patient-card">
        {loading ? (
          <div className="loading">Loading patients...</div>
        ) : filteredPatients.length === 0 ? (
          <div className="empty">No patients found</div>
        ) : (
          <table className="patient-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Blood</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Disease</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.map((p) => (
                <tr key={p._id}>
                  <td className="name">{p.name}</td>
                  <td>{p.age}</td>

                  <td>
                    <span className={`badge ${p.gender}`}>
                      {p.gender}
                    </span>
                  </td>

                  <td>
                    <span className="blood">{p.bloodGroup}</span>
                  </td>

                  <td>{p.phone}</td>
                  <td>{p.email}</td>
                  <td>{p.disease || "—"}</td>

                  {/* <td className="actions">
                    <button className="view">View</button>
                    <button className="delete">Delete</button>
                  </td> */}
                  <td className="actions">
  {p.loginId?.status === "approved" ? (
    <button
      className="block"
      onClick={() => updateStatus(p.loginId._id, "blocked")}
    >
      Block
    </button>
  ) : (
    <button
      className="unblock"
      onClick={() => updateStatus(p.loginId._id, "approved")}
    >
      Unblock
    </button>
  )}
</td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ViewPatient;
