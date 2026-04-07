function EmployeeDashboard() {

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Employee Dashboard 👨‍💻</h1>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default EmployeeDashboard;