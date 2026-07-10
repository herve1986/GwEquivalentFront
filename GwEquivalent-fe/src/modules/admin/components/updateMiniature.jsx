

export default function UpdateMiniature(){
    
    return(
        <div className="relative border border-[#c5a059]/40 bg-[#0d0d0e] p-5">
            <div className="mb-4 border-b border-[#2a2a2a]/60 pb-3">
                <h4 className="font-serif text-sm uppercase tracking-wider text-[#c5a059]">
                Éditer les spécifications de Lieutenant en Armure Phobos
                </h4>
            </div>

            <form className="space-y-4 font-sans text-xs">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                    <label className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                    Nom de la Figurine
                    <span className="text-red-500"> *</span>
                    </label>

                    <input
                    type="text"
                    required
                    placeholder="Ex: Terminators Space Marines..."
                    defaultValue="Lieutenant en Armure Phobos"
                    className="w-full border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:outline-none"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-[9px] font-semibold uppercase tracking-wider text-[#a8a892]">
                    URL de l'image de la Figurine
                    <span className="text-red-500"> *</span>
                    </label>

                    <input
                    type="url"
                    required
                    placeholder="Ex: https://images.unsplash.com/photo-..."
                    className="w-full border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:border-[#c5a059] focus:outline-none"
                    />
                </div>
                </div>

                <div className="space-y-1.5">
                <label className="block text-[9px] uppercase tracking-wider text-[#a8a892]">
                    Description tactique &amp; équipements
                </label>

                <textarea
                    rows={3}
                    placeholder="Décrivez son rôle sur la table, ses options d'armement standard..."
                    defaultValue="Expert en embuscades et en infiltration."
                    className="w-full resize-none border border-[#2a2a2a] bg-[#141416] px-3 py-2 text-[#e0e0d6] focus:outline-none"
                />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    className="border border-[#2a2a2a] px-3 py-1.5 text-[#888] hover:text-white"
                >
                    Annuler
                </button>

                <button
                    type="submit"
                    className="bg-[#c5a059] px-4 py-1.5 font-semibold uppercase tracking-wider text-black"
                >
                    Sauvegarder la Miniature
                </button>
                </div>
            </form>
            </div>
    )
}
