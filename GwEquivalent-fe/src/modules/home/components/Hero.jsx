import { useNavigate } from "react-router-dom";

export default function Hero() {

    const navigate = useNavigate();

  return (
    <main className="flex-1 flex flex-col justify-center max-w-4xl mx-auto px-6 py-12 relative z-10 w-full space-y-10">
        <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-white uppercase">
            WARHAMMER
            <span className="text-[#c5a059] italic font-serif">
                {" "}
                Proxy Tactical
            </span>
            </h1>

            <div className="w-40 h-0.5 bg-[#c5a059] mx-auto opacity-60"></div>

            <p className="text-xs md:text-sm font-sans text-[#a8a892] max-w-xl mx-auto leading-relaxed uppercase tracking-wider">
            Trouvez et centralisez d&apos;excellents plans d&apos;impression 3D
            (fichiers STL) pour servir d&apos;alternatives créatives ou de proxies
            aux figurines et unités officiels Games Workshop.
            </p>
        </div>

        <div className="border border-[#2a2a2a]/60 rounded-xl bg-[#111112]/40 divide-y divide-[#2a2a2a]/30 overflow-hidden shadow-2xl">
            <button 
            onClick={() => navigate("/40k")}
            type="button"
            className="group relative flex w-full flex-col justify-between gap-4 px-6 py-5 text-left transition-all duration-300 hover:bg-white/[0.015] md:flex-row md:items-center md:px-8 md:py-6 transition cursor-pointer"
            >
               <div
                className="absolute left-0 top-0 w-1.5 h-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ backgroundColor: "rgb(56, 189, 248)" }}
                ></div>

                <div className="flex items-center gap-4 md:gap-6">
                <span className="font-mono text-xs text-[#444] group-hover:text-white/80 transition-colors">
                    01
                </span>

                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                    <h2 className="text-xl md:text-2xl font-serif font-light text-[#e0e0d6] group-hover:text-white transition-colors">
                        Warhammer 40,000
                    </h2>
                    </div>

                    <p className="text-xs text-[#a8a892] max-w-xl group-hover:text-[#c0c0b8] transition-colors line-clamp-1">
                    Centralisez et explorez des alternatives de figurines et fichiers STL
                    </p>
                </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-[#2a2a2a]/40 pt-3 md:pt-0">
                    <div className="flex items-center gap-3">
                        <span className="text-[9px] font-mono tracking-wider px-2 py-0.5 uppercase rounded border bg-[#38bdf8]/10 text-[#38bdf8] border-[#38bdf8]/20">
                        Proxies STL 40k
                        </span>
                    </div>

                    <div
                        className="flex items-center gap-2 text-xs font-mono transition-transform duration-300 group-hover:translate-x-1"
                        style={{ color: "rgb(56, 189, 248)" }}
                    >
                        <span className="text-[9px] tracking-widest uppercase font-sans font-bold hidden sm:inline">
                        Explorer
                        </span>

                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-skull w-4 h-4"
                        aria-hidden="true"
                        >
                        <path d="m12.5 17-.5-1-.5 1h1z"></path>
                        <path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"></path>
                        <circle cx="15" cy="12" r="1"></circle>
                        <circle cx="9" cy="12" r="1"></circle>
                        </svg>
                    </div>
                </div>
            </button>

            <button 
            onClick={() => navigate("/aos")}
            type="button"
            className="group relative w-full px-6 py-5 md:px-8 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.015] transition-all duration-300">
                <div
                    className="absolute left-0 top-0 w-1.5 h-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ backgroundColor: "rgb(234, 179, 8)" }}
                >
                </div>
                <div className="flex items-center gap-4 md:gap-6">
                    <span className="font-mono text-xs text-[#444] group-hover:text-white/80 transition-colors">
                    02
                    </span>

                    <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl md:text-2xl font-serif font-light text-[#e0e0d6] group-hover:text-white transition-colors">
                        Age of Sigmar
                        </h2>
                    </div>

                    <p className="text-xs text-[#a8a892] max-w-xl group-hover:text-[#c0c0b8] transition-colors line-clamp-1">
                        Centralisez et explorez des alternatives de figurines et fichiers STL
                    </p>
                    </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-[#2a2a2a]/40 pt-3 md:pt-0">
                    <div className="flex items-center gap-3">
                    <span className="text-[9px] font-mono tracking-wider px-2 py-0.5 uppercase rounded border bg-[#eab308]/10 text-[#eab308] border-[#eab308]/20">
                        Proxies STL Aos
                    </span>
                    </div>

                    <div
                    className="flex items-center gap-2 text-xs font-mono transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "rgb(234, 179, 8)" }}
                    >
                    <span className="text-[9px] tracking-widest uppercase font-sans font-bold hidden sm:inline">
                        Explorer
                    </span>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-swords w-4 h-4"
                        aria-hidden="true"
                    >
                        <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline>
                        <line x1="13" x2="19" y1="19" y2="13"></line>
                        <line x1="16" x2="20" y1="16" y2="20"></line>
                        <line x1="19" x2="21" y1="21" y2="19"></line>
                        <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"></polyline>
                        <line x1="5" x2="9" y1="14" y2="18"></line>
                        <line x1="7" x2="4" y1="17" y2="20"></line>
                        <line x1="3" x2="5" y1="19" y2="21"></line>
                    </svg>
                    </div>
                </div>
            </button>

            <button 
            onClick={() => navigate("/horus-heresy")}
            type="button"
            className="group relative w-full px-6 py-5 md:px-8 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.015] transition-all duration-300 transition cursor-pointer">
                <div
                    className="absolute left-0 top-0 w-1.5 h-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ backgroundColor: "rgb(244, 63, 94)" }}
                ></div>

                <div className="flex items-center gap-4 md:gap-6">
                    <span className="font-mono text-xs text-[#444] group-hover:text-white/80 transition-colors">
                    03
                    </span>

                    <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl md:text-2xl font-serif font-light text-[#e0e0d6] group-hover:text-white transition-colors">
                        The Horus Heresy
                        </h2>
                    </div>

                    <p className="text-xs text-[#a8a892] max-w-xl group-hover:text-[#c0c0b8] transition-colors line-clamp-1">
                        Centralisez et explorez des alternatives de figurines et fichiers STL
                    </p>
                    </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-[#2a2a2a]/40 pt-3 md:pt-0">
                    <div className="flex items-center gap-3">
                    <span className="text-[9px] font-mono tracking-wider px-2 py-0.5 uppercase rounded border bg-[#f43f5e]/10 text-[#f43f5e] border-[#f43f5e]/20">
                        Proxies STL 30K
                    </span>
                    </div>

                    <div
                    className="flex items-center gap-2 text-xs font-mono transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "rgb(244, 63, 94)" }}
                    >
                    <span className="text-[9px] tracking-widest uppercase font-sans font-bold hidden sm:inline">
                        Explorer
                    </span>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-flame w-4 h-4"
                        aria-hidden="true"
                    >
                        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"></path>
                    </svg>
                    </div>
                </div>
            </button>
        </div>
    </main>
  );
}