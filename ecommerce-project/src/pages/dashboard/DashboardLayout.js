import { Link, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="dashboard">
      <h1>My Dashboard</h1>

      <div className="dashboard-container">
        <div className="sidebar">
          <h3>Menu</h3>

          <Link to="/dashboard">Dashboard Home</Link>
          <Link to="/dashboard/profile">Profile</Link>
          <Link to="/dashboard/orders">Orders</Link>
          <Link to="/dashboard/settings">Settings</Link>
        </div>

        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
