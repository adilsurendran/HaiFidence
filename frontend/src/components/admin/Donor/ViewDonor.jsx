import React, { useEffect, useState } from "react";
import "./ViewDonor.css";
import api from "../../../api";

function ViewDonor() {
  const [donors, setDonors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchDonors = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/viewall/donors");
      setDonors(res.data);
    } catch (e) {
      console.error(e);
      alert("Failed to load donors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const updateStatus = async (loginId, status) => {
    if (!window.confirm(`Are you sure you want to ${status}?`)) return;

    try {
      await api.put(`/admin/donor/status/${loginId}`, { status });
      fetchDonors();
    } catch (e) {
      console.error(e);
      alert("Action failed");
    }
  };

  const filtered = donors.filter((d) =>
    `${d.name} ${d.email} ${d.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="donor-page">
      {/* Header */}
      <div className="donor-header">
        <div>
          <h2>All Donors</h2>
          <p>Manage registered blood donors</p>
        </div>

        <input
          type="text"
          placeholder="Search by name, email, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Card */}
      <div className="donor-card">
        {loading ? (
          <div className="loading">Loading donors...</div>
        ) : filtered.length === 0 ? (
          <div className="empty">No donors found</div>
        ) : (
          <table className="donor-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Blood</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((d) => (
                <tr key={d._id}>
                  <td className="name">{d.name}</td>
                  <td>{d.age}</td>

                  <td>
                    <span className={`badge ${d.gender}`}>
                      {d.gender}
                    </span>
                  </td>

                  <td className="blood">{d.bloodGroup}</td>
                  <td>{d.phone}</td>
                  <td>{d.email}</td>

                  <td>
                    <span
                      className={`status ${d.loginId?.status}`}
                    >
                      {d.loginId?.status}
                    </span>
                  </td>

                  <td className="actions">
                    {d.loginId?.status === "approved" ? (
                      <button
                        className="block"
                        onClick={() =>
                          updateStatus(d.loginId._id, "blocked")
                        }
                      >
                        Block
                      </button>
                    ) : (
                      <button
                        className="unblock"
                        onClick={() =>
                          updateStatus(d.loginId._id, "approved")
                        }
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

export default ViewDonor;
