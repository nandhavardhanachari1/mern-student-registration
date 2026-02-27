import React, { useState } from "react";
import axios from "axios";
import "./App.css"; // optional for styling

function App() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [alert, setAlert] = useState({ message: "", type: "" });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/students", student);
      setAlert({ message: res.data.message, type: "success" });
      setStudent({ name: "", email: "", age: "", course: "" }); // clear form
    } catch (err) {
      setAlert({ message: err.response?.data?.error || "Error saving student", type: "error" });
    }

    // remove alert after 3 seconds
    setTimeout(() => setAlert({ message: "", type: "" }), 3000);
  };

  return (
    <div className="container">
      <h1>Student Registration</h1>

      {alert.message && (
        <div className={`alert ${alert.type}`}>
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={student.name}
          placeholder="Name"
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          value={student.email}
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          value={student.age}
          placeholder="Age"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="course"
          value={student.course}
          placeholder="Course"
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;