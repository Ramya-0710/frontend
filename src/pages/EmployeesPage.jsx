import { useEffect, useState } from "react";
import axios from "axios";

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users/employees",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setEmployees(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-2xl font-bold mb-6">
        Employees List 👨‍💼
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-500 text-sm">
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Approved</th>
              <th>Rejected</th>
              <th>Pending</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-t">
                <td className="py-2">{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.designation || "-"}</td>
                <td>{emp.approvedLeaves || 0}</td>
                <td>{emp.rejectedLeaves || 0}</td>
                <td>{emp.pendingLeaves || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default EmployeesPage;