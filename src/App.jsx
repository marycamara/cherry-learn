import { Routes, Route } from "react-router-dom";

import SideBar from "./assets/Components/Sidebar/Sidebar";
import Header from "./assets/components/Header/Header";

import Dashboard from "./Pages/Dashboard";
import Journal from "./Pages/Journal";
import Notes from "./Pages/Notes";

function App() {
  return (
    <div className="app-layout">
      <SideBar />

      <main className="main-content">
        <Header />
      </main>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/notes" element={<Notes />} />
      </Routes>
    </div>
  );
}

export default App;
