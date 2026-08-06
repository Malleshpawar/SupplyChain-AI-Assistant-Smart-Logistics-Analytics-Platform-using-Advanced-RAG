import { Link, useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  return (

    <div className="sidebar">

      <div className="logo">
        SupplyChainX
      </div>

      <Link to="/" className="menu-link">
        <div className={`menu-item ${location.pathname === "/" ? "active" : ""}`}>
          Dashboard
        </div>
      </Link>

      <Link to="/analytics" className="menu-link">
        <div className={`menu-item ${location.pathname === "/analytics" ? "active" : ""}`}>
          Analytics
        </div>
      </Link>

      <Link to="/fleet" className="menu-link">
        <div className={`menu-item ${location.pathname === "/fleet" ? "active" : ""}`}>
          Fleet
        </div>
      </Link>

      <Link to="/inventory" className="menu-link">
        <div className={`menu-item ${location.pathname === "/inventory" ? "active" : ""}`}>
          Inventory
        </div>
      </Link>

      <Link to="/warehouse" className="menu-link">
        <div className={`menu-item ${location.pathname === "/warehouse" ? "active" : ""}`}>
          Warehouse
        </div>
      </Link>

      <Link to="/deliveries" className="menu-link">
        <div className={`menu-item ${location.pathname === "/deliveries" ? "active" : ""}`}>
          Deliveries
        </div>
      </Link>

      <Link to="/alerts" className="menu-link">
        <div className={`menu-item ${location.pathname === "/alerts" ? "active" : ""}`}>
          Alerts
        </div>
      </Link>

      <Link to="/suppliers" className="menu-link">
        <div className={`menu-item ${location.pathname === "/suppliers" ? "active" : ""}`}>
          Suppliers
        </div>
      </Link>

      <Link to="/ai-predictions" className="menu-link">
        <div className={`menu-item ${location.pathname === "/ai-predictions" ? "active" : ""}`}>
          AI Predictions
        </div>
      </Link>

    </div>

  );
}

export default Navbar;