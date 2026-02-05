import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const loadPosts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      alert("Failed to load posts");
    }
  };

  const deletePost = async (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Not authorized");
      return;
    }

    await fetch(`http://localhost:5000/api/posts/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    loadPosts();
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="dashboard-bg">
      <div className="page-content">
        <div className="dashboard">
          <div className="dashboard-title">Admin Dashboard</div>
          <button className="nav-btn" onClick={() => navigate("/create")}>
            Create New Post
          </button>
          <button
            className="nav-btn logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              navigate("/");
            }}
          >
            Logout
          </button>

          {posts.map((post) => (
            <div className="post-card" key={post._id}>
              <div className="post-title">{post.title}</div>
              <div className="post-content">
                {post.content.split("\n").map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
              <div className="post-author">By {post.author}</div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className="edit-btn"
                  onClick={() => navigate(`/edit/${post._id}`)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deletePost(post._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
