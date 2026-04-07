function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome {user?.name} 👋</h1>
      <p>You are logged in successfully</p>
    </div>
  );
}

export default Dashboard;