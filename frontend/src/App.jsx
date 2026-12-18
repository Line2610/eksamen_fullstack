import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Filmoversigt from "./pages/Filmoversigt";

function App() {
  const [activePage, setActivePage] = useState("film");

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main className="main-content">
        {activePage === "film" ? <Filmoversigt /> : <p>Vælg en side i menuen.</p>}
      </main>
    </div>
  );
}

export default App;
