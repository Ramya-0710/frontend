import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddEmployee() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [designation, setDesignation] = useState("");
const [department, setDepartment] = useState("");
  const handleAddEmployee = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
          role: "employee",
          department,
          designation
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Employee created ✅");
navigate("/manager-dashboard/add-employee");

      setName("");
      setEmail("");
      setPassword("")
      setDepartment("")
      setDesignation("")

    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-2xl font-bold mb-6">
        Add Employee 👨‍💻
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md max-w-md">

        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-3 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Temporary Password"
          className="border p-2 w-full mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      
      <input
            type="text"
            placeholder="Department"
            className="border p-2 w-full mb-4 rounded"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
          <input
            type="text"
            placeholder="Designation"
            className="border p-2 w-full mb-4 rounded"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
          />

        <button
          onClick={handleAddEmployee}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Create Employee
        </button>

      </div>

    </div>
  );
}

export default AddEmployee;