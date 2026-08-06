import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

import "../App.css";

function Alerts() {

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {

    axios.get("http://127.0.0.1:8000/alerts")
      .then((response) => {
        setAlerts(response.data);
      });

  }, []);

  return (
  <div className="dashboard-layout">

    <Navbar />

    <div className="main-content">

      <h1>Live Alerts Center</h1>

      <p
        style={{
          color: "#6b7280",
          marginBottom: "30px"
        }}
      >
        Real-time monitoring of inventory and logistics alerts
      </p>

      {/* ALERT SUMMARY */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px"
        }}
      >

        <div
          style={{
            background: "#dc2626",
            color: "white",
            padding: "25px",
            borderRadius: "20px"
          }}
        >
          <h2>Critical Alerts</h2>
          <h1>{alerts.length}</h1>
        </div>

        <div
          style={{
            background: "#f59e0b",
            color: "white",
            padding: "25px",
            borderRadius: "20px"
          }}
        >
          <h2>Pending Issues</h2>
          <h1>14</h1>
        </div>

        <div
          style={{
            background: "#16a34a",
            color: "white",
            padding: "25px",
            borderRadius: "20px"
          }}
        >
          <h2>Resolved Today</h2>
          <h1>32</h1>
        </div>

      </div>

      {/* ALERT TABLE */}

      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
        }}
      >

        <h2 style={{ marginBottom: "20px" }}>
          Alert Monitoring Panel
        </h2>

        <table>
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Inventory Level</th>
              <th>Severity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {alerts.map((item, index) => (

              <tr key={index}>

                <td>{item.product_id}</td>

                <td>{item.inventory_level}</td>

                <td
                  style={{
                    color: "red",
                    fontWeight: "bold"
                  }}
                >
                  HIGH
                </td>

                <td
                  style={{
                    color: "#dc2626",
                    fontWeight: "bold"
                  }}
                >
                  ACTIVE
                </td>

              </tr>

            ))}

          </tbody>
        </table>

      </div>

    </div>

  </div>
);
}

export default Alerts;