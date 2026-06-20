import { Routes, Route, Outlet } from "react-router-dom";
import Hero from "./modules/home/components/Hero";
import Navbar from "./modules/shared/componemnts/Navbar";
import UniversePage from "./modules/universe/components/UniversePage";

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] font-sans text-[#e0e0d6] transition-all duration-500 relative overflow-hidden">
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 blur-[130px] select-none pointer-events-none"
        style={{ backgroundColor: "#c5a059" }}
      />

      <div
        className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full opacity-5 blur-[150px] select-none pointer-events-none"
        style={{ backgroundColor: "#38bdf8" }}
      />

      <Navbar />
      <Outlet />
      
      
    </div>
  );
}

export default App;