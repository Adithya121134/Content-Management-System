import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const createPost = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        content,
        author: "Admin"
      })
    });
    if (res.ok) navigate("/dashboard");
    else alert("Failed to create post");
  };
  return (
    <div className="dashboard-bg">
      <div className="page-content">
        <div className="glass-card">
          <h2>Create Post</h2>
          <input
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Content"
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={createPost}>Publish</button>
        </div>
      </div>
    </div>
  );
}
