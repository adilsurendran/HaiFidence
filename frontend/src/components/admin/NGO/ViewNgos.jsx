// import React, { useEffect, useState } from "react";
// import { Table, Badge, Card, Spinner, Button } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import api from "../../../api";

// export default function ViewNgos() {
//   const [ngos, setNgos] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // -----------------------------
//   // Fetch NGOs (Mock for now)
//   // -----------------------------
// const getallNgos = async(req,res)=>{
//     try{
//         const res = await api.get("/admin/getall/ngos")
//         // console.log(res);
//         setLoading(false)
//         setNgos(res.data.ngos)
//     }
//     catch(e){
//         console.log(e);
        
//     }
// }

//   useEffect(() => {
//     getallNgos()
//   }, []);

//   // -----------------------------
//   // Delete NGO (UI only)
//   // -----------------------------
//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this NGO?")) return;

//     setNgos((prev) => prev.filter((ngo) => ngo._id !== id));
//     alert("NGO deleted (UI only)");
//   };

//   return (
//     <Card className="shadow-sm">
//       <Card.Body>
//         <Card.Title className="mb-4">All Registered NGOs</Card.Title>

//         {loading ? (
//           <div className="text-center py-4">
//             <Spinner animation="border" />
//           </div>
//         ) : (
//           <Table bordered hover responsive>
//             <thead className="table-dark">
//               <tr>
//                 <th>#</th>
//                 <th>NGO Name</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Address</th>
//                 <th style={{ width: "160px" }}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {ngos.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="text-center">
//                     No NGOs found
//                   </td>
//                 </tr>
//               ) : (
//                 ngos.map((ngo, index) => (
//                   <tr key={ngo._id}>
//                     <td>{index + 1}</td>
//                     <td>{ngo.name}</td>
//                     <td>{ngo.email}</td>
//                     <td>{ngo.phone}</td>
//                     <td>
//                         {ngo.address}
//                     </td>
//                     <td>
//                       <Button
//                         size="sm"
//                         variant="outline-primary"
//                         className="me-2"
//                         onClick={() => navigate(`/admin/ngos/edit/${ngo._id}`)}
//                       >
//                         Edit
//                       </Button>

//                       <Button
//                         size="sm"
//                         variant="outline-danger"
//                         onClick={() => handleDelete(ngo._id)}
//                       >
//                         Delete
//                       </Button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </Table>
//         )}
//       </Card.Body>
//     </Card>
//   );
// }


import React, { useEffect, useState } from "react";
import api from "../../../api";
import { useNavigate } from "react-router-dom";
import "../donor/ViewDonor.css"; // 👈 reuse SAME CSS

export default function ViewNgos() {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getallNgos = async () => {
    try {
      const res = await api.get("/admin/getall/ngos");
      setNgos(res.data.ngos);
      setLoading(false);
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  };

  useEffect(() => {
    getallNgos();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this NGO?")) return;
    try{
      const res = await api.delete(`/admin/ngo/${id}`)
      console.log(res);
      
          alert("NGO deleted");
          getallNgos();
    }
    catch(e){
      console.log(e);
      
    }
  };

  return (
    <div className="donor-page">
      {/* Header */}
      <div className="donor-header">
        <div>
          <h2>All NGOs</h2>
          <p>Manage registered NGOs</p>
        </div>
      </div>

      {/* Card */}
      <div className="donor-card">
        {loading ? (
          <div className="loading">Loading NGOs...</div>
        ) : ngos.length === 0 ? (
          <div className="empty">No NGOs found</div>
        ) : (
          <table className="donor-table">
            <thead>
              <tr>
                <th>#</th>
                <th>NGO Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {ngos.map((ngo, index) => (
                <tr key={ngo._id}>
                  <td>{index + 1}</td>
                  <td className="name">{ngo.name}</td>
                  <td>{ngo.email}</td>
                  <td>{ngo.phone}</td>
                  <td>{ngo.address}</td>
                  <td className="actions">
                    <button
                      className="unblock"
                      onClick={() =>
                        navigate(`/admin/ngos/edit/${ngo._id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="block"
                      onClick={() => handleDelete(ngo._id)}
                    >
                      Delete
                    </button>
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
