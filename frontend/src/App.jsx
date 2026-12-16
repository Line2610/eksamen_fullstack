import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Filmoversigt from "./pages/Filmoversigt";

function App() {
  const [activePage, setActivePage] = useState("");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main style={{ flex: 1, padding: "24px" }}>{activePage === "films" && <Filmoversigt />}</main>
    </div>
  );
}

export default App;
