// import { Form, Link, NavLink, useRouteLoaderData } from "react-router-dom";
// import { useUser } from "@/shared/context/useUser";
// import { useState } from "react";


export default function Navbar() {
    // const { user } = useUser();
    // const token = useRouteLoaderData("root");
    // const [open, setOpen] = useState(false);
    // const isAdmin = user?.role && user.role.includes("admin");

    return (
        <nav className="border-b border-[#3d3d33] bg-[#0a0a0b]/80 backdrop-blur-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-6 py-5 md:py-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center md:text-left">
                    <p className="text-[#a8a892] uppercase tracking-[0.3em] text-[10px] font-sans">
                        Imperial Archives
                    </p>
                    <h1 id="app-main-title" className="text-3xl md:text-4xl font-serif font-light tracking-tight text-[#e0e0d6]">
                        Warhammer <span className="text-[#c5a059] italic font-serif">Tactical</span>
                    </h1>
                    <p className="text-xs text-[#a8a892]/80 font-mono">
                    Index de factions 40k &amp; Age of Sigmar avec simulateurs
                    </p>
                </div>
                <div className="flex gap-8 text-sm uppercase tracking-widest font-sans">
                    <button id="select-40k-tab" className="pb-1 transition-all duration-300 font-sans tracking-widest text-[#666] text-xs uppercase cursor-pointer text-[#c5a059] border-b border-[#c5a059]">
                        40,000
                    </button>
                    <button id="select-aos-tab" className="pb-1 transition-all duration-300 font-sans tracking-widest text-[#666] text-xs uppercase cursor-pointer hover:text-[#a8a892]">
                        Age of Sigmar
                    </button>
                </div>
            </div>
        </nav>
    );
}