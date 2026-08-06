import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function AIPredictions() {

  const [riskScore, setRiskScore] = useState(0);
  const [forecast, setForecast] = useState([]);
  const [warehouseRisk, setWarehouseRisk] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/ai/risk-score")
      .then((response) => {
        setRiskScore(response.data.risk_score);
      });

    axios
      .get("http://127.0.0.1:8000/ai/demand-forecast")
      .then((response) => {
        setForecast(response.data);
      });

    axios
      .get("http://127.0.0.1:8000/ai/warehouse-risk")
      .then((response) => {
        setWarehouseRisk(response.data);
      });

  }, []);

  return (
    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>AI Prediction Center</h1>

        <div
          style={{
            background:"#dc2626",
            color:"white",
            padding:"25px",
            borderRadius:"20px",
            marginBottom:"25px"
          }}
        >
          <h2>Supply Chain Risk Score</h2>
          <h1>{riskScore}%</h1>
        </div>

        <div
          style={{
            background:"white",
            padding:"25px",
            borderRadius:"20px",
            marginBottom:"25px"
          }}
        >
          <h2>Demand Forecast</h2>

          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={forecast}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="month"/>
              <YAxis/>
              <Tooltip/>

              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#2563eb"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            background:"white",
            padding:"25px",
            borderRadius:"20px"
          }}
        >
          <h2>Warehouse Risk Prediction</h2>

          <table>
            <thead>
              <tr>
                <th>Warehouse</th>
                <th>Risk</th>
              </tr>
            </thead>

            <tbody>

              {warehouseRisk.map((item,index)=>(
                <tr key={index}>
                  <td>{item.warehouse}</td>

                  <td
                    style={{
                      color:
                        item.risk==="HIGH"
                          ? "red"
                          : item.risk==="MEDIUM"
                          ? "orange"
                          : "green",
                      fontWeight:"bold"
                    }}
                  >
                    {item.risk}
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

export default AIPredictions;