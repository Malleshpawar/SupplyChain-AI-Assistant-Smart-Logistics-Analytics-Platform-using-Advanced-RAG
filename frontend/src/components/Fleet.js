import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./Navbar";

function Fleet() {

  const [fleet, setFleet] = useState([]);

  useEffect(() => {

    axios.get("http://127.0.0.1:8000/fleet/live")
      .then((response) => {
        setFleet(response.data);
      });

  }, []);

  return (
    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>Fleet Monitoring</h1>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            marginTop: "30px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
          }}
        >

          <h2 style={{ marginBottom: "20px" }}>
            Live Vehicle Tracking
          </h2>

          <table>

            <thead>

              <tr>
                <th>Vehicle</th>
                <th>Driver</th>
                <th>Status</th>
                <th>Fuel</th>
                <th>Delay</th>
              </tr>

            </thead>

            <tbody>

              {fleet.map((item, index) => (

                <tr key={index}>

                  <td>{item.Vehicle_ID}</td>

                  <td>{item.Driver_ID}</td>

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

                  <td>{item.Fuel_Consumption}</td>

                  <td>{item.Delay_Minutes} mins</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Fleet;