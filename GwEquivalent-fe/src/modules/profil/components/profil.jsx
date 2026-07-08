import { useNavigate } from "react-router-dom"

export default function Profil(){

    const navigate = useNavigate();

    return(
    <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-6">
        <div className="flex items-center gap-4">
            <button 
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] text-xs uppercase tracking-wider transition cursor-pointer"
            >
            ← Retour à l'accueil
            </button>

            <div className="space-y-0.5">
            <span className="text-[10px] tracking-[0.25em] text-[#666] uppercase font-bold block">
                Espace Profil du Scribe
            </span>

            <div className="text-[#a8a892] text-xs italic">
                Personnalisation de vos archives d'armée et états de service tactiques
            </div>
            </div>
        </div>
    </div>
    )
};
