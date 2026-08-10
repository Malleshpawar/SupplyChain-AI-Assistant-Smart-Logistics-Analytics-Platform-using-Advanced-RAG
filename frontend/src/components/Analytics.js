import { useEffect, useState } from "react";
import api from "../api";

import Navbar from "./Navbar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import "../App.css";

function Analytics() {

  const [analytics, setAnalytics] = useState([]);

  const [revenue, setRevenue] = useState(0);
  const [deliverySuccess, setDeliverySuccess] = useState(0);
  const [activeShipments, setActiveShipments] = useState(0);
  const [totalInventory, setTotalInventory] = useState(0);

  useEffect(() => {

  api
    .get("http://127.0.0.1:8000/analytics/orders-by-region")
    .then((response) => {
      setAnalytics(response.data);
    });

  api
    .get("http://127.0.0.1:8000/analytics/revenue")
    .then((response) => {
      setRevenue(response.data.revenue);
    });

  api
    .get("http://127.0.0.1:8000/analytics/delivery-success")
    .then((response) => {
      setDeliverySuccess(response.data.success_rate);
    });

  api
    .get("http://127.0.0.1:8000/analytics/active-shipments")
    .then((response) => {
      setActiveShipments(response.data.active_shipments);
    });

  api
  .get("http://127.0.0.1:8000/analytics/total-inventory")
  .then((response) => {
    setTotalInventory(response.data?.total_inventory ?? 0);
  })
  .catch((err) => {
    console.error(err);
    setTotalInventory(0);
  });

}, []);

  return (

    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>Analytics Dashboard</h1>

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
            <h2>Total Revenue</h2>
            <h1>
              ₹{Number(revenue).toLocaleString()}
            </h1>
          </div>

          <div
          style={{
            background: "#16a34a",
            color: "white",
            padding: "25px",
            borderRadius: "20px"
            }}
>
          <h2>Delivery Success</h2>
          <h1>{Number(deliverySuccess).toFixed(2)}%</h1>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Active Shipments</h2>
            <h1>{activeShipments}</h1>
          </div>

          <div
            style={{
              background: "#7c3aed",
              color: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >
            <h2>Total Inventory</h2>
            <h1>{totalInventory}</h1>
          </div>

        </div>

        {/* CHARTS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "25px",
            marginBottom: "30px"
          }}
        >

          {/* BAR CHART */}

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >

            <h2>Orders by Region</h2>

            <ResponsiveContainer width="100%" height={350}>

              <BarChart data={analytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="Region" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="total_orders"
                  fill="#2563eb"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

          {/* PIE CHART */}

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "20px"
            }}
          >

            <h2>Fleet Status</h2>

            <ResponsiveContainer width="100%" height={350}>

              <PieChart>

                <Pie
                  data={[
                    { name: "Active", value: 70 },
                    { name: "Delayed", value: 20 },
                    { name: "Maintenance", value: 10 }
                  ]}
                  dataKey="value"
                  outerRadius={110}
                  label
                >

                  <Cell fill="#16a34a" />
                  <Cell fill="#dc2626" />
                  <Cell fill="#f59e0b" />

                </Pie>

                <Tooltip />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* LINE CHART */}

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px"
          }}
        >

          <h2>Monthly Shipment Trend</h2>

          <ResponsiveContainer width="100%" height={350}>

            <LineChart
              data={[
                { month: "Jan", shipments: 400 },
                { month: "Feb", shipments: 600 },
                { month: "Mar", shipments: 500 },
                { month: "Apr", shipments: 800 },
                { month: "May", shipments: 750 }
              ]}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="shipments"
                stroke="#2563eb"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Analytics;