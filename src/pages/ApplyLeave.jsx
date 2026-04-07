import { useState, useEffect } from "react";
import axios from "axios";

function ApplyLeave() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [backupEmployee, setBackupEmployee] = useState("");
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/users/employees",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEmployees(res.data);
    };

    fetchEmployees();
  }, []);

  const handleApplyLeave = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/leaves/apply",
        {
          startDate,
          endDate,
          reason,
          backupEmployee,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Leave Applied ✅");
      

    } catch (error) {
      alert("Error applying leave");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Apply Leave</h1>

      <input
        type="date"
        className="border p-2 mb-3 w-full"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 mb-3 w-full"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <textarea
        placeholder="Reason"
        className="border p-2 mb-3 w-full"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      {/* BACKUP EMPLOYEE */}
      <select
        className="border p-2 mb-3 w-full"
        value={backupEmployee}
        onChange={(e) => setBackupEmployee(e.target.value)}
      >
        <option value="">Select Backup Employee</option>
        {employees.map((emp) => (
          <option key={emp._id} value={emp._id}>
            {emp.name}
          </option>
        ))}
      </select>

      <button
        onClick={handleApplyLeave}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Apply Leave
      </button>
    </div>
  );
}

export default ApplyLeave;