import React, { useEffect, useState } from "react";
import { Card, Spinner, Badge, Row, Col } from "react-bootstrap";
import api from "../../api";
import "../admin/Awareness.css"; // reuse same css

export default function AwarenessFeed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔁 CHANGE ROLE HERE (ngo | donor | patient)
//   const role = "ngo";
const role = localStorage.getItem("role");


  const loadPosts = async () => {
    try {
      const res = await api.get(`/commonapis/get/role/based/awareness/${role}`);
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

  if (loading) return <Spinner />;

  if (posts.length === 0) {
    return <p className="text-muted">No awareness posts available.</p>;
  }

  return (
    <div>
      <h2 className="page-title">Awarness Posts</h2>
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
                <Badge bg="info">Awareness</Badge>
              </div>

              <p className="text-muted awareness-desc">
                {post.description}
              </p>

              <small className="text-secondary mt-auto">
                {new Date(post.createdAt).toLocaleDateString()}
              </small>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
    </div>
  );
}
