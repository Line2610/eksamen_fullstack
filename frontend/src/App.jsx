import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Filmoversigt from "./pages/Filmoversigt";
import Forestillinger from "./pages/Forestillinger";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Sidebar />}>
          <Route index element={<Navigate to="/film" replace />} />
          <Route path="film" element={<Filmoversigt />} />
          <Route path="forestillinger" element={<Forestillinger />} />
          <Route path="dashboard" element={<Dashboard />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
