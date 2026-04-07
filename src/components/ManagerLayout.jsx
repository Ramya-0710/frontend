import { Link, Outlet, useNavigate } from "react-router-dom";

function ManagerLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#1e293b] text-white p-5 flex flex-col">

        <h1 className="text-xl font-bold mb-6">Manager</h1>

        <Link to="/manager-dashboard" className="mb-3">Dashboard</Link>
        <Link to="/manager-dashboard/employees" className="mb-3">Employees</Link>
        <Link to="/manager-dashboard/add-employee" className="mb-3">Add Employees</Link>
        <Link to="/manager-dashboard/manage-leaves" className="mb-3">Manage Leaves</Link>
        <Link to="/manager-dashboard/calendar" className="mb-3">Calendar</Link>
        <Link to="/manager-dashboard/events" className="mb-3">Events</Link>
        <Link to="/manager-dashboard/holidays" className="mb-3">Holidays</Link>
        <Link to="/manager-dashboard/profile" className="mb-3">Profile</Link>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 px-3 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 bg-gray-100 p-6 overflow-auto">
        <Outlet />
      </div>

    </div>
  );
}

export default ManagerLayout;