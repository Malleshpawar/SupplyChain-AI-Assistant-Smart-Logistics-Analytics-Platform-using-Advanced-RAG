import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {

  const location = useLocation();
  const navigate = useNavigate();

  const name = localStorage.getItem("name");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (

    <div
      className="sidebar"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh"
      }}
    >

      <div className="logo">
        SupplyChainX
      </div>

      <Link to="/dashboard" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/dashboard" ? "active" : ""
          }`}
        >
          Dashboard
        </div>
      </Link>

      <Link to="/analytics" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/analytics" ? "active" : ""
          }`}
        >
          Analytics
        </div>
      </Link>

      <Link to="/fleet" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/fleet" ? "active" : ""
          }`}
        >
          Fleet
        </div>
      </Link>

      <Link to="/inventory" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/inventory" ? "active" : ""
          }`}
        >
          Inventory
        </div>
      </Link>

      <Link to="/warehouse" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/warehouse" ? "active" : ""
          }`}
        >
          Warehouse
        </div>
      </Link>

      <Link to="/deliveries" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/deliveries" ? "active" : ""
          }`}
        >
          Deliveries
        </div>
      </Link>

      <Link to="/alerts" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/alerts" ? "active" : ""
          }`}
        >
          Alerts
        </div>
      </Link>

      <Link to="/suppliers" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/suppliers" ? "active" : ""
          }`}
        >
          Suppliers
        </div>
      </Link>

      <Link to="/chat" className="menu-link">
      <div
      className={`menu-item ${
        location.pathname === "/chat" ? "active" : ""
      }`}
      >
        AI Chat
        </div>
        </Link>

      <Link to="/ai-predictions" className="menu-link">
        <div
          className={`menu-item ${
            location.pathname === "/ai-predictions" ? "active" : ""
          }`}
        >
          AI Predictions
        </div>
      </Link>

      {/* User Info & Logout */}

      <div
        style={{
          marginTop: "auto",
          padding: "20px",
          color: "white",
          borderTop: "1px solid rgba(255,255,255,0.2)"
        }}
      >
        <p style={{ marginBottom: "15px" }}>
          Welcome,
          <br />
          <strong>{name}</strong>
        </p>

        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "10px",
            background: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Logout
        </button>
      </div>

    </div>

  );
}

export default Navbar;