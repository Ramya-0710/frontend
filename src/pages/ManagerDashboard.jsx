import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ManagerDashboard() {
  const [stats, setStats] = useState({});
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      // DASHBOARD DATA
      const res = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("DASHBOARD:", res.data);
      setStats(res.data);

      // 🔥 PENDING LEAVES
      const pendingRes = await axios.get(
        "http://localhost:5000/api/dashboard/pending",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("PENDING:", pendingRes.data);
      setPendingLeaves(pendingRes.data);

      // 🔥 TEMP CHART DATA (so chart shows)
      setChartData([
        { month: "Jan", value: 10 },
        { month: "Feb", value: 20 },
        { month: "Mar", value: 30 },
        { month: "Apr", value: 15 },
        { month: "May", value: 25 },
      ]);

    } catch (error) {
      console.error("ERROR:", error.response?.data || error.message);
    }
  };

  fetchData();
}, []);;

  // APPROVE / REJECT
  const handleAction = async (id, status) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/leaves/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert(`Leave ${status}`);
    window.location.reload();
  };

  return (
    <div>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          + Add Event
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-5 gap-6 mb-6">

        <div className="bg-white p-3 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Employees</h3>
          <p className="text-2xl font-bold">{stats.totalEmployees || 0}</p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Approved</h3>
          <p className="text-2xl font-bold text-green-600">
            {stats.approvedLeaves || 0}
          </p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Pending</h3>
          <p className="text-2xl font-bold text-yellow-500">
            {stats.pendingLeaves || 0}
          </p>
        </div>

        <div className="bg-white p-3 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">On Leave Today</h3>
          <p className="text-2xl font-bold text-red-500">
            {stats.todayLeaveCount || 0}
          </p>
        </div>

      {/*upcoming leaves*/}
       <div className="bg-white p-3 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Upcoming Leaves</h3>
          <p className="text-2xl font-bold text-red-500">
            {stats.pendingLeavesCount || 0}
          </p>
        </div>


      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-3 gap-6">

        {/* CHART */}
        <div className="col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Leave Analytics</h2>

          <ResponsiveContainer width="50%" height={230}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* REMINDERS */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Reminders</h2>

          {stats.upcomingLeaves?.slice(0, 3).map((r, i) => (
            <div key={i} className="mb-3">
              <p className="font-medium">{r.name}</p>
              <p className="text-sm text-gray-500">
                {new Date(r.startDate).toLocaleDateString()}
              </p>
            </div>
          ))}

        </div>

        {/* PENDING LEAVES */}
        <div className="col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Pending Leaves</h2>

          {pendingLeaves.map((leave) => (
            <div
              key={leave._id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <p>{leave.name}</p>
                <p className="text-sm text-gray-500">
                  {new Date(leave.startDate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleAction(leave._id, "Approved")}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleAction(leave._id, "Rejected")}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default ManagerDashboard;