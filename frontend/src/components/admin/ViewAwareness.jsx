// import React, { useEffect, useState } from "react";
// import { Card, Spinner, Badge, Row, Col } from "react-bootstrap";
// import api from "../../api";
// import "./Awareness.css"; // ✅ add css

// export default function ViewAwareness() {
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const loadPosts = async () => {
//     try {
//       const res = await api.get("/admin/get/awareness");
//       setPosts(res.data.posts);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadPosts();
//   }, []);

//   if (loading) return <Spinner />;

//   return (
//     <Row className="g-3">
//       {posts.map((post) => (
//         <Col key={post._id} xs={12} sm={6} md={4} lg={3}>
//           <Card className="awareness-card shadow-sm border-0">
//             {/* Image */}
//             {post.image && (
//               <div className="awareness-image-wrapper">
//                 <img
//                   src={`http://localhost:8000${post.image}`}
//                   alt={post.title}
//                 />
//               </div>
//             )}

//             <Card.Body className="d-flex flex-column">
//               <div className="d-flex justify-content-between align-items-center mb-1">
//                 <h6 className="fw-bold text-truncate">{post.title}</h6>
//                 <Badge bg="warning">Admin</Badge>
//               </div>

//               <p className="text-muted awareness-desc">
//                 {post.description}
//               </p>

//               <small className="text-secondary mt-auto">
//                 {new Date(post.createdAt).toLocaleDateString()}
//               </small>
//             </Card.Body>
//           </Card>
//         </Col>
//       ))}
//     </Row>
//   );
// }


import React, { useEffect, useState } from "react";
import {
  Card,
  Spinner,
  Badge,
  Row,
  Col,
  Button,
  Modal,
  Form
} from "react-bootstrap";
import api from "../../api";
import "./Awareness.css";

export default function ViewAwareness() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit modal states
  const [showEdit, setShowEdit] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [preview, setPreview] = useState(null);

  // -----------------------
  // Load posts
  // -----------------------
  const loadPosts = async () => {
    try {
      const res = await api.get("/admin/get/awareness");
      setPosts(res.data.posts);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // -----------------------
  // Open edit modal
  // -----------------------
  const noteEdit = (post) => {
    setSelectedPost(post);
    setPreview(post.image ? `http://localhost:8000${post.image}` : null);
    setShowEdit(true);
  };

  // -----------------------
  // Handle edit change
  // -----------------------
  const handleEditChange = (e) => {
    setSelectedPost({ ...selectedPost, [e.target.name]: e.target.value });
  };

  const handleEditImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedPost({ ...selectedPost, imageFile: file });
    setPreview(URL.createObjectURL(file));
  };

  // -----------------------
  // Update post
  // -----------------------
  const updatePost = async () => {
    try {
      const data = new FormData();
      data.append("title", selectedPost.title);
      data.append("description", selectedPost.description);
      if (selectedPost.imageFile) {
        data.append("image", selectedPost.imageFile);
      }

      await api.put(`/admin/update/awareness/${selectedPost._id}`, data);

      setShowEdit(false);
      loadPosts();
    } catch (err) {
      alert("Update failed");
    }
  };

  // -----------------------
  // Delete post
  // -----------------------
  const deletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this awareness post?"))
      return;

    try {
      await api.delete(`/admin/delete/awareness/${id}`);
      loadPosts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) return <Spinner />;

  return (
    <>
      <Row className="g-3">
        {posts.map((post) => (
          <Col key={post._id} xs={12} sm={6} md={4} lg={3}>
            <Card className="awareness-card shadow-sm border-0">
              {post.image && (
                <div className="awareness-image-wrapper">
                  <img
                    src={`http://localhost:8000${post.image}`}
                    alt={post.title}
                  />
                </div>
              )}

              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <h6 className="fw-bold text-truncate">{post.title}</h6>
                  <Badge bg="warning">Admin</Badge>
                </div>

                <p className="text-muted awareness-desc">
                  {post.description}
                </p>

                <small className="text-secondary">
                  {new Date(post.createdAt).toLocaleDateString()}
                </small>

                {/* ACTION BUTTONS */}
                <div className="d-flex gap-2 mt-2">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    onClick={() => noteEdit(post)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => deletePost(post._id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ================= EDIT MODAL ================= */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Awareness</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedPost && (
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  name="title"
                  value={selectedPost.title}
                  onChange={handleEditChange}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={selectedPost.description}
                  onChange={handleEditChange}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Change Image</Form.Label>
                <Form.Control type="file" onChange={handleEditImage} />
              </Form.Group>

              {preview && (
                <img
                  src={preview}
                  alt="preview"
                  className="img-fluid rounded mt-2"
                />
              )}
            </Form>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEdit(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={updatePost}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
