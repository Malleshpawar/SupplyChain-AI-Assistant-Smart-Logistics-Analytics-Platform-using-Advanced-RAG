import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function Warehouse() {

  const [warehouse, setWarehouse] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/warehouse")
      .then((response) => {
        setWarehouse(response.data);
      });

  }, []);

  return (

    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>Warehouse Operations</h1>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px"
          }}
        >

          <table>

            <thead>

              <tr>
                <th>Warehouse</th>
                <th>Inbound</th>
                <th>Outbound</th>
                <th>Utilization</th>
                <th>Workforce</th>
              </tr>

            </thead>

            <tbody>

              {warehouse.slice(0,50).map((item,index)=>(

                <tr key={index}>

                  <td>{item.Warehouse_ID}</td>
                  <td>{item.Inbound_Quantity}</td>
                  <td>{item.Outbound_Quantity}</td>
                  <td>{item.Storage_Utilization}%</td>
                  <td>{item.Workforce_Count}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Warehouse;