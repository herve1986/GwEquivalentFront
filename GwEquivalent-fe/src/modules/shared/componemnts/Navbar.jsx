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
                        Warhammer <span className="text-[#c5a059] italic font-serif">Proxy Tactical</span>
                    </h1>
                    <p className="text-xs text-[#a8a892]/80 font-mono">
                    Index des plans d'impresion 3D pour Warhammer
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        className="rounded-md border border-[#c5a059]/50 px-5 py-2 text-xs font-sans uppercase tracking-widest text-[#c5a059] transition-all duration-300 hover:border-[#c5a059] hover:bg-[#c5a059]/10 hover:text-[#f5f0df]"
                    >
                        Connexion
                    </button>
                </div>
            </div>
        </nav>
    );
}