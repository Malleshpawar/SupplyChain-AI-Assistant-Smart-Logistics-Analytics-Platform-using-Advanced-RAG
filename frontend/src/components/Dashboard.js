import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

import {
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "../App.css";

function Dashboard() {

  const [orders, setOrders] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [fleet, setFleet] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [summary, setSummary] = useState({});

  useEffect(() => {
    
    axios.get("http://127.0.0.1:8000/dashboard-summary")
.then((response) => {
    setSummary(response.data);
});

    axios.get("http://127.0.0.1:8000/orders")
      .then((response) => {
        setOrders(response.data);
      });

    axios.get("http://127.0.0.1:8000/alerts")
      .then((response) => {
        setAlerts(response.data);
      });

    axios.get("http://127.0.0.1:8000/fleet/live")
      .then((response) => {
        setFleet(response.data);
      });

    axios.get("http://127.0.0.1:8000/analytics/orders-by-region")
      .then((response) => {
        setAnalytics(response.data);
      });

  }, []);

  return (
  <div className="dashboard-layout">

    <Navbar />

    <div className="main-content">

      <h1
        style={{
          fontSize: "42px",
          color: "#111827"
        }}
      >
        SupplyChainX Dashboard
      </h1>

      <p
        style={{
          color: "#6b7280",
          marginBottom: "40px"
        }}
      >
        Global Supply Chain Command Center
      </p>

      {/* KPI CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "40px"
        }}
      >

        <div
          style={{
            background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
            color: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
          }}
        >
          <h2>Total Orders</h2>
          <h1 style={{ fontSize: "50px" }}>
            {summary.total_orders}
          </h1>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg,#dc2626,#991b1b)",
            color: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
          }}
        >
          <h2>Inventory Alerts</h2>
          <h1 style={{ fontSize: "50px" }}>
            {summary.total_alerts}
          </h1>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg,#16a34a,#166534)",
            color: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
          }}
        >
          <h2>Fleet Vehicles</h2>
          <h1 style={{ fontSize: "50px" }}>
            {summary.total_fleet}
          </h1>
        </div>

      </div>

      {/* CHARTS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "25px",
          marginBottom: "40px"
        }}
      >

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            Orders by Region
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={analytics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Region" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="total_orders"
                fill="#2563eb"
                radius={[10,10,0,0]}
              />
            </BarChart>
          </ResponsiveContainer>

        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            Order Status
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <PieChart>

              <Pie
                data={[
                  { name: "Completed", value: 65 },
                  { name: "Pending", value: 20 },
                  { name: "Cancelled", value: 15 }
                ]}
                cx="50%"
                cy="50%"
                outerRadius={110}
                dataKey="value"
                label
              >
                <Cell fill="#16a34a" />
                <Cell fill="#f59e0b" />
                <Cell fill="#dc2626" />
              </Pie>

              <Tooltip />
              <Legend />

            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* TABLES */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px"
        }}
      >

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            Inventory Alerts
          </h2>

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Level</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {alerts.map((item, index) => (
                <tr key={index}>
                  <td>{item.product_id}</td>
                  <td>{item.inventory_level}</td>
                  <td style={{ color: "red", fontWeight: "bold" }}>
                    LOW
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            Live Fleet Monitoring
          </h2>

          <table>
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Status</th>
                <th>Delay</th>
              </tr>
            </thead>

            <tbody>
              {fleet.slice(0, 5).map((item, index) => (
                <tr key={index}>
                  <td>{item.Vehicle_ID}</td>
                  <td
                    style={{
                      color:
                        item.Route_Status === "Delayed"
                          ? "red"
                          : "green",
                      fontWeight: "bold"
                    }}
                  >
                    {item.Route_Status}
                  </td>
                  <td>{item.Delay_Minutes} mins</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>

  </div>
);
}

export default Dashboard;