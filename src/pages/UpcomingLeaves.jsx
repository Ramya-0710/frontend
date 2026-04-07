import { useEffect, useState } from "react";
import axios from "axios";

function UpcomingLeaves() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/dashboard",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setData(res.data.upcomingLeaves);
    };

    fetch();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Upcoming Leaves</h1>

      {data.map((emp, i) => (
        <div key={i} className="border p-3 mb-2 rounded">
          <p>{emp.name}</p>
          <p className="text-sm">
            {new Date(emp.startDate).toLocaleDateString()} →{" "}
            {new Date(emp.endDate).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default UpcomingLeaves;