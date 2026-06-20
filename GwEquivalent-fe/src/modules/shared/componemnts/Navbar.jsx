import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [universesOpen, setUniversesOpen] = useState(false);

  const goToUniverse = (path) => {
    navigate(path);
    setUniversesOpen(false);
  };

  return (
    <nav className="border-b border-[#3d3d33] bg-[#0a0a0b]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-5 md:py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <button
          onClick={() => navigate("/")}
          type="button"
          className="space-y-1 text-center md:text-left cursor-pointer"
        >
          <p className="text-[#a8a892] uppercase tracking-[0.3em] text-[10px] font-sans">
            Imperial Archives
          </p>

          <div>
            <h1
              id="app-main-title"
              className="text-3xl md:text-4xl font-serif font-light tracking-tight text-[#e0e0d6]"
            >
              Warhammer{" "}
              <span className="text-[#c5a059] italic font-serif">
                Proxy Tactical
              </span>
            </h1>
          </div>

          <p className="text-xs text-[#a8a892]/80 font-mono">
            Index des plans d'impresion 3D pour Warhammer
          </p>
        </button>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              type="button"
              onClick={() => setUniversesOpen(!universesOpen)}
              className="rounded-md border border-[#c5a059]/50 bg-[#0a0a0b] px-5 py-2 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#151516] hover:text-[#f5f0df] cursor-pointer"
            >
              Choisir un univers
            </button>

            {universesOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-md border border-[#2a2a2a] bg-[#0a0a0b] shadow-xl z-50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => goToUniverse("/40k")}
                  className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-[#c5a059] hover:bg-[#141416] hover:text-[#f5f0df] cursor-pointer"
                >
                  Warhammer 40,000
                </button>

                <button
                  type="button"
                  onClick={() => goToUniverse("/aos")}
                  className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-[#c5a059] hover:bg-[#141416] hover:text-[#f5f0df] cursor-pointer"
                >
                  Age of Sigmar
                </button>

                <button
                  type="button"
                  onClick={() => goToUniverse("/horus-heresy")}
                  className="block w-full px-4 py-3 text-left text-xs font-sans uppercase tracking-widest text-[#c5a059] hover:bg-[#141416] hover:text-[#f5f0df] cursor-pointer"
                >
                  The Horus Heresy
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="rounded-md border border-[#c5a059]/50 px-5 py-2 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/10 hover:text-[#f5f0df] cursor-pointer"
          >
            Connexion
          </button>
        </div>
      </div>
    </nav>
  );
}