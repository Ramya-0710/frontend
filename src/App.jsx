import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import EmployeesPage from "./pages/EmployeesPage";
import AddEmployee from "./pages/AddEmployee";
import TodayLeaves from "./pages/TodayLeaves";
import PendingLeaves from "./pages/PendingLeaves";
import UpcomingLeaves from "./pages/UpcomingLeaves";
import ApprovedLeaves from "./pages/ApprovedLeaves";
import ApplyLeave from "./pages/ApplyLeave";

function App() {
  return (
    <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/employees" element={<EmployeesPage />} />
 <Route path="/add-employee" element={<AddEmployee />} />
  <Route path="/today-leaves" element={<TodayLeaves />} />
<Route path="/pending-leaves" element={<PendingLeaves />} />
<Route path="/upcoming-leaves" element={<UpcomingLeaves />} />
 <Route path="/approved-leaves" element={<ApprovedLeaves />} /> 
 <Route path="/apply-leave" element={<ApplyLeave />} />
 <Route
    path="/manager-dashboard"
    element={
      <ProtectedRoute role="manager">
        <ManagerDashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/employee-dashboard"
    element={
      <ProtectedRoute role="employee">
        <EmployeeDashboard />
      </ProtectedRoute>
    }
  />
</Routes>
  );
}

export default App;
     