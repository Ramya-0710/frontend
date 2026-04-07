import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ManagerDashboard() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState(null);
  const [showEmployees, setShowEmployees] = useState(false);
  const [employees, setEmployees] = useState([]);
  useEffect(() => {
  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (error) {
      console.error(error);
    }
  };
   const fetchEmployees = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get("http://localhost:5000/api/users/employees", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setEmployees(res.data);
  } catch (error) {
    console.error(error);
  }
};
  fetchStats();
  fetchEmployees();
}, []);
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const user = JSON.parse(localStorage.getItem("user"));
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
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Employee created ✅");

    setShowForm(false);
    setName("");
    setEmail("");
    setPassword("");

  } catch (error) {
    alert(error.response?.data?.message || "Error");
  }
};
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

  <h1 className="text-2xl font-bold text-gray-800">
    Manager Dashboard 👨‍💼
  </h1>

  <div className="flex gap-3">
    <button
  onClick={() => navigate("/add-employee")}
  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
>
  + Add Employee
</button>

    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded-lg"
    >
      Logout
    </button>
  </div>

</div>
     {showForm && (
  <div className="bg-white p-6 rounded-xl shadow-md mb-6">

    <h2 className="text-lg font-semibold mb-4">
      Add Employee
    </h2>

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
      className="border p-2 w-full mb-3 rounded"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button
      onClick={handleAddEmployee} 
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Create Employee
    </button>

  </div>
)}

      {/* WELCOME */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
   {/* STATS */}
<div className="grid grid-cols-3 gap-6 mt-6">

  {/* TOTAL EMPLOYEES */}
  <div
  onClick={() => navigate("/employees")}
  className="bg-white p-5 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition"
>
  <h3 className="text-gray-500 text-sm">Total Employees</h3>
  <p className="text-2xl font-bold text-gray-800 mt-2">
    {stats?.totalEmployees || 0}
  </p>
</div>

  {/* APPROVED LEAVES */}
  <div
  onClick={() => navigate("/approved-leaves")}
  className="bg-white p-5 rounded-xl shadow-sm cursor-pointer"
>
  <h3 className="text-gray-500 text-sm">Approved Leaves</h3>
  <p className="text-2xl font-bold text-green-600 mt-2">
    {stats?.approvedLeaves || 0}
  </p>
</div>

  {/* PENDING LEAVES */}
   

  <div
  onClick={() => navigate("/today-leaves")}
  className="bg-white p-5 rounded-xl shadow-sm cursor-pointer"
>
  <h3 className="text-gray-500 text-sm">On Leave Today</h3>
  <p className="text-2xl font-bold text-red-500 mt-2">
    {stats?.todayLeaveCount || 0}
  </p>
</div>
 
  <div
  onClick={() => navigate("/pending-leaves")}
  className="bg-white p-5 rounded-xl shadow-sm cursor-pointer"
>
  <h3 className="text-gray-500 text-sm">Pending Leaves</h3>
  <p className="text-2xl font-bold text-yellow-500 mt-2">
    {stats?.pendingLeaves || 0}
  </p>
</div>

<div
  onClick={() => navigate("/upcoming-leaves")}
  className="bg-white p-5 rounded-xl shadow-sm cursor-pointer"
>
  <h3 className="text-gray-500 text-sm">Upcoming Leaves</h3>
  <p className="text-2xl font-bold text-blue-500 mt-2">
    {stats?.upcomingLeaves?.length || 0}
  </p>
</div> 

</div>
     {showEmployees && (
  <div className="bg-white mt-8 p-6 rounded-xl shadow-sm">
    <h2 className="text-lg font-semibold mb-4">Employees</h2>

    <table className="w-full text-left">
      <thead>
        <tr className="text-gray-500 text-sm">
          <th className="pb-2">Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Designation</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((emp) => (
          <tr key={emp._id} className="border-t">
            <td className="py-2">{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.department || "-"}</td>
            <td>{emp.designation || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
        <h2 className="text-lg text-gray-700">
          Welcome {user?.name} 👋
        </h2>
      </div>

    </div>
  );
}

export default ManagerDashboard;