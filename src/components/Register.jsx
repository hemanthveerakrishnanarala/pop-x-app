import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    localStorage.setItem("user", JSON.stringify(form));
    navigate("/profile");
  };

  return (
    <div className="container">
      <div className="card">

        <h1>Create your PopX account</h1>

        <input
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          name="company"
          placeholder="Company Name"
          onChange={handleChange}
        />

        <div className="radio-group">
          <p>Are you an Agency?</p>

          <label>
            <input
              type="radio"
              value="Yes"
              checked={form.agency === "Yes"}
              onChange={(e) =>
                setForm({ ...form, agency: e.target.value })
              }
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              value="No"
              checked={form.agency === "No"}
              onChange={(e) =>
                setForm({ ...form, agency: e.target.value })
              }
            />
            No
          </label>
        </div>

        <button
          className="btn-primary"
          onClick={handleSubmit}
        >
          Create Account
        </button>

      </div>
    </div>
  );
}

export default Register;