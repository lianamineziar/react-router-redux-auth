import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login() {
  const [role, setRole] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      username === savedUser.username &&
      password === savedUser.password &&
      role === savedUser.role
    ) {
      dispatch(login(role));
      navigate(role === "admin" ? "/admin" : "/user");
    } else {
      alert("Invalid credentials or role");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        {!role && (
          <div className="role-buttons">
            <button
              className="admin-btn"
              onClick={() => setRole("admin")}
            >
              Login as Admin
            </button>

            <button
              className="user-btn"
              onClick={() => setRole("user")}
            >
              Login as User
            </button>
          </div>
        )}

        {role && (
          <>
            <p><b>Role:</b> {role}</p>

            <input
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="primary-btn" onClick={handleLogin}>
              Login
            </button>
          </>
        )}

        <button
          className="link-btn"
          onClick={() => navigate("/register")}
        >
          New user? Register here
        </button>
      </div>
    </div>
  );
}

export default Login;
