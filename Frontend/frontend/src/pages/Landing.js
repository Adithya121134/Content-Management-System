import { useNavigate } from "react-router-dom";
export default function Landing() {
  const navigate = useNavigate();
  const handleUserRole = () => {
    localStorage.setItem("role", "user");
    navigate("/user-dashboard");
  };
  const handleAdminRole = () => {
    localStorage.setItem("role", "admin");
    navigate("/login");
  };
  return (
    <div className="landing-bg">
      <div className="landing-overlay"></div>
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">Knowledgeable Contents</h1>
          <p className="landing-subtitle">Choose Your Role</p>
          <div className="role-buttons">
            <button className="role-btn user-btn" onClick={handleUserRole}>
              <span className="role-icon">👤</span>
              <span className="role-text">User</span>
              <span className="role-desc">View Posts</span>
            </button>
            <button className="role-btn admin-btn" onClick={handleAdminRole}>
              <span className="role-icon">⚙️</span>
              <span className="role-text">Admin</span>
              <span className="role-desc">Manage Posts</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}