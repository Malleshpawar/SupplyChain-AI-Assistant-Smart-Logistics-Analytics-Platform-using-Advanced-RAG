import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./Navbar";

function Inventory() {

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

        <h1>Inventory Management</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
            gap: "20px",
            marginTop: "30px",
            marginBottom: "30px"
          }}
        >

          <div
            style={{
              background: "#2563eb",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Total Alerts</h2>
            <h1>{alerts.length}</h1>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Critical Items</h2>
            <h1>12</h1>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Warehouses</h2>
            <h1>8</h1>
          </div>

        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >

          <h2 style={{ marginBottom: "20px" }}>
            Inventory Alert Center
          </h2>

          <table>

            <thead>

              <tr>
                <th>Product ID</th>
                <th>Inventory Level</th>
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
                    LOW STOCK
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

export default Inventory;