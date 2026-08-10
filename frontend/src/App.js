import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import AIChat from "./components/AIChat";

import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import Fleet from "./components/Fleet";
import Inventory from "./components/Inventory";
import Alerts from "./components/Alerts";
import Suppliers from "./components/Suppliers";
import Warehouse from "./components/Warehouse";
import Deliveries from "./components/Deliveries";
import AIPredictions from "./components/AIPredictions";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* Dashboard */}

        <Route
        path="/dashboard"
        element={
        <ProtectedRoute>
          <Dashboard />
          </ProtectedRoute>
        }
        />

        <Route
        path="/chat"
        element={
        <ProtectedRoute>
          <AIChat />
          </ProtectedRoute>
        }
        />

        <Route
          path="/analytics"
          element={<ProtectedRoute>
            <Analytics/>
            </ProtectedRoute>}
        />

        <Route
          path="/fleet"
          element={<ProtectedRoute>
            <Fleet/>
            </ProtectedRoute>}
        />

        <Route
          path="/inventory"
          element={<ProtectedRoute>
            <Inventory/>
            </ProtectedRoute>}
        />

        <Route
          path="/alerts"
          element={<ProtectedRoute>
            <Alerts/>
            </ProtectedRoute>}
        />

        <Route
          path="/suppliers"
          element={<ProtectedRoute>
            <Suppliers/>
            </ProtectedRoute>}
        />

        <Route
          path="/warehouse"
          element={<ProtectedRoute>
            <Warehouse/>
            </ProtectedRoute>}
        />

        <Route
          path="/deliveries"
          element={<ProtectedRoute>
            <Deliveries/>
            </ProtectedRoute>}
        />

        <Route
          path="/ai-predictions"
          element={<ProtectedRoute>
            <AIPredictions/>
            </ProtectedRoute>}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
