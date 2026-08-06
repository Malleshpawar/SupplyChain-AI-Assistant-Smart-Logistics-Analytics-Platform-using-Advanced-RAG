import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function Deliveries() {

  const [deliveries, setDeliveries] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/deliveries")
      .then((response) => {
        setDeliveries(response.data);
      });

  }, []);

  return (

    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>Delivery Tracking</h1>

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
                <th>Delivery ID</th>
                <th>Status</th>
                <th>Delivery Time</th>
                <th>Rating</th>
                <th>Region</th>
              </tr>

            </thead>

            <tbody>

              {deliveries.slice(0,50).map((item,index)=>(

                <tr key={index}>

                  <td>{item.Delivery_ID}</td>
                  <td>{item.Delivery_Status}</td>
                  <td>{item.Delivery_Time}</td>
                  <td>{item.Customer_Rating}</td>
                  <td>{item.Delivery_Region}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Deliveries;