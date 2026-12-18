import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Filmoversigt from "./pages/Filmoversigt";
import Forestillinger from "./pages/Forestillinger";

function App() {
  const [activePage, setActivePage] = useState("films");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main style={{ flex: 1, minWidth: 0, padding: "24px" }}>
        {activePage === "films" && <Filmoversigt />}
        {activePage === "forestillinger" && <Forestillinger />}
      </main>
    </div>
  );
}

export default App;
