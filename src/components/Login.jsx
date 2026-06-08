import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (
      user?.email === email &&
      user?.password === password
    ) {
      navigate("/profile");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container">
      <div className="card">

        <h1>Signin to your PopX account</h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

          <button
  className="btn-login"
  disabled={!email || !password}
  onClick={handleLogin}
>
  Login
</button>
     

      </div>
    </div>
  );
}

export default Login;