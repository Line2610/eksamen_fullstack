import { useState } from "react";
import Sidebar from "./components/Sidebar";
import FilmOgGenrer from "./pages/FilmOgGenrer";

function App() {
  const [activePage, setActivePage] = useState("");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main style={{ flex: 1, padding: "24px" }}>
        {activePage === "films" ? (
          <FilmOgGenrer />
        ) : (
          <p>Vælg en side i menuen.</p>
        )}
      </main>
    </div>
  );
}

export default App;
