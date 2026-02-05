import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import DashImage from "../assets/Dash.jpg";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/posts/${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setContent(res.data.content);
      })
      .catch(() => alert("Failed to load post"));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    axios.put(
      `http://localhost:5000/api/posts/${id}`,
      { title, content },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    )
    .then(() => {
      alert("Post updated");
      navigate("/dashboard");
    })
    .catch(() => alert("Update failed"));
  };

return (
<div className="edit-bg" style={{backgroundImage: `url(${DashImage})`}}>
<div className="page-content">
    <form className="glass-card" onSubmit={handleUpdate}>
    <h2>Edit Post</h2>

    <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
    />

    <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
    />

    <button type="submit">Update</button>
    </form>
</div>
</div>
);
}
export default EditPost;