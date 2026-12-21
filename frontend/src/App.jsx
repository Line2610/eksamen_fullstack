import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Filmoversigt from "./pages/Filmoversigt";
import Forestillinger from "./pages/Forestillinger";
import Billetter from "./pages/Billetter.jsx";
import Sidebar from "./components/Sidebar.jsx";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Sidebar />}>
          <Route index element={<Navigate to="/film" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="film" element={<Filmoversigt />} />
          <Route path="forestillinger" element={<Forestillinger />} />
          <Route path="billetter" element={<Billetter />} />
          <Route path="*" element={<Navigate to="/film" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
