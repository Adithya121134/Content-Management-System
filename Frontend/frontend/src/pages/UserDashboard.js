import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardImg from "../assets/Dash.jpg";

export default function UserDashboard() {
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

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="dashboard-bg">
      <div className="page-content">
        <div className="dashboard">
          <div className="dashboard-title">User Dashboard</div>

          <button
            className="nav-btn logout-btn"
            onClick={() => {
              localStorage.removeItem("role");
              navigate("/");
            }}
          >
            Back to Home
          </button>

          {posts.length === 0 ? (
            <div className="no-posts">
              <p>No posts available</p>
            </div>
          ) : (
            posts.map((post) => (
              <div className="post-card" key={post._id}>
                <img 
                  src={DashboardImg} 
                  alt={post.title}
                  className="post-image"
                />
                <div className="post-body">
                  <div className="post-title">{post.title}</div>

                  <div className="post-content">
                    {post.content.split("\n").map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>

                  <div className="post-meta">
                    <div className="post-author">By {post.author}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
