import { useEffect, useState } from "react";
import { factionLabels } from "../../../constants/enums";

export default function CreateArmy() {

    useEffect(() => {

    });

    return (
    <div className="lg:col-span-8 space-y-6">
            <div className="p-6 bg-[#141416] border border-[#2a2a2a] relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#c5a059]"></div>

                <div className="border-b border-[#2a2a2a]/40 pb-4 mb-5 flex items-center justify-between">
                <div>
                    <h3 className="font-serif text-lg text-[#e0e0d6]">
                    Création d'une nouvelle Armée
                    </h3>

                    <p className="text-[10px] text-[#666] font-mono uppercase tracking-wider">
                    Nouveau registre de combat
                    </p>
                </div>

                <button className="text-xs text-[#888] hover:text-white border border-[#2a2a2a] px-3 py-1 bg-[#0a0a0b] cursor-pointer">
                    Annuler
                </button>
                </div>

                <form className="space-y-5 text-xs font-sans">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                    <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                        Nom de l'Armée <span className="text-red-500">*</span>
                    </label>

                    <input
                        required
                        placeholder="Ex: Culte de la Peste, Nécrons..."
                        className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                        type="text"
                        value=""
                    />
                    </div>

                    <div className="space-y-1.5">
                    <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                        Système de Jeu <span className="text-red-500">*</span>
                    </label>

                    <select className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none">
                        <option value="40K">Warhammer 40,000</option>
                        <option value="AOS">Warhammer Age of Sigmar</option>
                        <option value="HH">The Horus Heresy</option>
                        <option value="KT">Kill Team</option>
                    </select>
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                        Faction <span className="text-red-500">*</span>
                    </label>

                    <input
                        required
                        placeholder="Ex: Space Marines, Xenos, Imperium..."
                        className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                        type="text"
                        value="Imperium"
                    />
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                        Description <span className="text-red-500">*</span>
                    </label>

                    <textarea
                        required
                        rows="3"
                        placeholder="Résumez l'identité galactique, tactique ou magique de l'armée..."
                        className="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059] resize-none"
                    ></textarea>
                    </div>
                </div>

                <div className="pt-4 border-t border-[#2a2a2a] flex justify-end gap-3">
                    <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] font-serif uppercase font-bold tracking-wider transition cursor-pointer"
                    >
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
                        className="lucide lucide-save w-4 h-4 inline mr-2"
                        aria-hidden="true"
                    >
                        <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path>
                        <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path>
                        <path d="M7 3v4a1 1 0 0 0 1 1h7"></path>
                    </svg>
                    Fonder l'Armée
                    </button>
                </div>
                </form>
            </div>
            </div>
    );
}