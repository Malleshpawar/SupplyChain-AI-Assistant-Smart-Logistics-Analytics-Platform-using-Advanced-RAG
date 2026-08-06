import Navbar from "./Navbar";
import "../App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Suppliers() {

  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {

    axios.get("http://127.0.0.1:8000/suppliers")
      .then((response) => {
        setSuppliers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (

    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>Supplier Management Portal</h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "30px"
          }}
        >
          Supplier ranking and procurement intelligence
        </p>

        {/* KPI CARDS */}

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
              background: "#2563eb",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Total Suppliers</h2>
            <h1>{suppliers.length}</h1>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Avg Rating</h2>
            <h1>
              {suppliers.length > 0
                ? (
                    suppliers.reduce(
                      (sum, item) => sum + item.Supplier_Rating,
                      0
                    ) / suppliers.length
                  ).toFixed(1)
                : 0}
            </h1>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>High Risk Suppliers</h2>
            <h1>
              {
                suppliers.filter(
                  (item) => item.Supplier_Rating < 3
                ).length
              }
            </h1>
          </div>

        </div>

        {/* TABLE */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >

          <h2 style={{ marginBottom: "20px" }}>
            Supplier Intelligence Table
          </h2>

          <table>

            <thead>

              <tr>
                <th>Supplier ID</th>
                <th>Category</th>
                <th>Rating</th>
                <th>Delivery Delay</th>
                <th>Defect Rate</th>
                <th>Region</th>
              </tr>

            </thead>

            <tbody>

              {suppliers.slice(0, 100).map((item, index) => (

                <tr
                  key={index}
                  style={{
                    textAlign: "center"
                  }}
                >

                  <td>{item.Supplier_ID}</td>

                  <td>{item.Product_Category}</td>

                  <td
                    style={{
                      color:
                        item.Supplier_Rating < 3
                          ? "red"
                          : "green",
                      fontWeight: "bold"
                    }}
                  >
                    {item.Supplier_Rating}
                  </td>

                  <td>{item.Delivery_Delay} Days</td>

                  <td>{item.Defect_Rate}%</td>

                  <td>{item.Region}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Suppliers;