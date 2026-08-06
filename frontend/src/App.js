import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import Fleet from "./components/Fleet";
import Inventory from "./components/Inventory";
import Alerts from "./components/Alerts";
import Suppliers from "./components/Suppliers";
import AIPredictions from "./components/AIPredictions";

import Warehouse from "./components/Warehouse";
import Deliveries from "./components/Deliveries";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/analytics" element={<Analytics />} />

        <Route path="/fleet" element={<Fleet />} />

        <Route path="/inventory" element={<Inventory />} />

        <Route path="/alerts" element={<Alerts />} />

        <Route path="/suppliers" element={<Suppliers />} />

        <Route
          path="/ai-predictions"
          element={<AIPredictions />}
        />

        <Route
          path="/warehouse"
          element={<Warehouse />}
        />

        <Route
          path="/deliveries"
          element={<Deliveries />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
