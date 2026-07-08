import { useNavigate } from "react-router-dom";


export default function Admin() {
  return (
    <div class="space-y-8 animate-fade-in text-[#e0e0d6] font-sans">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2a2a2a] pb-6">
        <div class="flex items-center gap-4">
          <button class="flex items-center gap-2 px-4 py-2 border border-[#2a2a2a] hover:border-[#c5a059] bg-[#141416] text-[#a8a892] hover:text-[#e0e0d6] text-xs uppercase tracking-wider transition cursor-pointer">
            &larr; Quitter le Portail Admin
          </button>
          <div class="space-y-0.5">
            <span class="text-[10px] tracking-[0.25em] text-[#c5a059] uppercase font-bold block">
              Scribe Imp&eacute;rial / Console d'Administration
            </span>
            <div class="text-[#a8a892] text-xs italic">
              Cr&eacute;ation, &eacute;dition et suppression d'arm&eacute;es,
              r&egrave;gles tactiques et figurines d'indexation
            </div>
          </div>
        </div>
        <button class="flex items-center gap-1.5 px-3 py-1.5 border border-red-950 hover:border-red-600 bg-red-950/20 text-red-400 hover:text-white text-[10px] uppercase tracking-wider transition cursor-pointer">
          <svg
            aria-hidden="true"
            class="lucide lucide-rotate-ccw w-3.5 h-3.5"
            fill="none"
            height="24"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            viewbox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
            <path d="M3 3v5h5"></path>
          </svg>
          R&eacute;initialiser le Catalogue
        </button>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-4 space-y-4">
          <div class="p-4 bg-[#141416] border border-[#2a2a2a]/60 space-y-4">
            <div class="flex items-center justify-between border-b border-[#2a2a2a]/40 pb-2">
              <h3 class="font-serif text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                <svg
                  aria-hidden="true"
                  class="lucide lucide-wrench w-4 h-4 text-[#c5a059]"
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewbox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path>
                </svg>
                Arm&eacute;es Actives
              </h3>
              <button
                class="p-1 border border-[#c5a059] text-[#c5a059] bg-[#c5a059]/5 hover:bg-[#c5a059]/20 transition cursor-pointer"
                title="Cr&eacute;er une nouvelle arm&eacute;e / faction"
              >
                <svg
                  aria-hidden="true"
                  class="lucide lucide-plus w-3.5 h-3.5"
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewbox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </button>
            </div>
            <div class="relative">
              <svg
                aria-hidden="true"
                class="lucide lucide-search absolute left-2 top-2 h-3.5 w-3.5 text-[#555]"
                fill="none"
                height="24"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                viewbox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="m21 21-4.34-4.34"></path>
                <circle cx="11" cy="11" r="8"></circle>
              </svg>
              <input
                class="w-full bg-[#0a0a0b] border border-[#2a2a2a]/60 text-xs text-[#e0e0d6] placeholder-[#555] pl-7 pr-3 py-1.5 focus:outline-none focus:border-[#c5a059]"
                placeholder="Filtrer les arm&eacute;es..."
                type="text"
                value=""
              />
            </div>
            <div class="space-y-2 max-h-[450px] overflow-y-auto pr-1">
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#c5a059] bg-[#c5a059]/5">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-shield w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Space Marines
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Imperium &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-swords w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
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
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Astra Militarum
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Imperium &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-award w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                      <circle cx="12" cy="8" r="6"></circle>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Adeptus Custodes
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Imperium &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-skull w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m12.5 17-.5-1-.5 1h1z"></path>
                      <path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"></path>
                      <circle cx="15" cy="12" r="1"></circle>
                      <circle cx="9" cy="12" r="1"></circle>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Chaos Space Marines
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Chaos &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-skull w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m12.5 17-.5-1-.5 1h1z"></path>
                      <path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"></path>
                      <circle cx="15" cy="12" r="1"></circle>
                      <circle cx="9" cy="12" r="1"></circle>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Death Guard
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Chaos &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-zap w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      N&eacute;crons
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Xenos &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-bug w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 20v-9"></path>
                      <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"></path>
                      <path d="M14.12 3.88 16 2"></path>
                      <path d="M21 21a4 4 0 0 0-3.81-4"></path>
                      <path d="M21 5a4 4 0 0 1-3.55 3.97"></path>
                      <path d="M22 13h-4"></path>
                      <path d="M3 21a4 4 0 0 1 3.81-4"></path>
                      <path d="M3 5a4 4 0 0 0 3.55 3.97"></path>
                      <path d="M6 13H2"></path>
                      <path d="m8 2 1.88 1.88"></path>
                      <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Tyranides
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Xenos &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-bone w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Orks
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      40K &bull; Xenos &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-zap w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Stormcast Eternals
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      AOS &bull; Order &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-leaf w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Sylvaneth
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      AOS &bull; Order &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-flame w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Slaves to Darkness
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      AOS &bull; Chaos &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-ghost w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9 10h.01"></path>
                      <path d="M15 10h.01"></path>
                      <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Nighthaunt
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      AOS &bull; Death &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div class="p-3 border flex items-center justify-between gap-3 cursor-pointer transition border-[#2a2a2a]/60 bg-[#0a0a0b]/40 hover:bg-[#0a0a0b]/80">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="p-1 bg-[#141416] border border-[#2a2a2a] text-[#c5a059] shrink-0">
                    <svg
                      aria-hidden="true"
                      class="lucide lucide-hammer w-3.5 h-3.5"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewbox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"></path>
                      <path d="m18 15 4-4"></path>
                      <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"></path>
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <span class="text-xs font-serif text-white hover:text-[#c5a059] transition block truncate">
                      Orruk Warclans
                    </span>
                    <span class="text-[8px] font-mono text-[#555] uppercase block tracking-wider">
                      AOS &bull; Destruction &bull; 3 Fig.
                    </span>
                  </div>
                </div>
                <button
                  class="p-1 text-[#555] hover:text-red-400 hover:bg-[#0a0a0b] transition rounded"
                  title="D&eacute;truire cette arm&eacute;e"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-trash2 lucide-trash-2 w-3 h-3"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:col-span-8 space-y-6">
          <div class="flex border-b border-[#2a2a2a]">
            <button class="px-5 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition cursor-pointer border-[#c5a059] text-[#c5a059] bg-[#141416]/40">
              Fiche de l'Arm&eacute;e (Space Marines)
            </button>
            <button class="px-5 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition cursor-pointer border-transparent text-[#666] hover:text-[#a8a892]">
              G&eacute;rer les Figurines (3)
            </button>
          </div>
          <div class="p-6 bg-[#141416] border border-[#2a2a2a] relative">
            <div class="absolute top-0 left-0 w-1 h-full bg-[#c5a059]"></div>
            <div class="border-b border-[#2a2a2a]/40 pb-4 mb-5 flex items-center justify-between">
              <div>
                <h3 class="font-serif text-lg text-[#e0e0d6]">
                  Sp&eacute;cifications Fondamentales de l'Arm&eacute;e
                </h3>
                <p class="text-[10px] text-[#666] font-mono uppercase tracking-wider">
                  ID Unique: space_marines
                </p>
              </div>
            </div>
            <form class="space-y-5 text-xs font-sans">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label class="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Nom de l'Arm&eacute;e
                    <span class="text-red-500">*</span>
                  </label>
                  <input
                    class="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                    placeholder="Ex: Culte de la Peste, N&eacute;crons..."
                    required=""
                    type="text"
                    value="Space Marines"
                  />
                </div>
                <div class="space-y-1.5">
                  <label class="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Syst&egrave;me de Jeu
                    <span class="text-red-500">*</span>
                  </label>
                  <select class="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none">
                    <option value="40K">Warhammer 40,000</option>
                    <option value="AOS">Warhammer Age of Sigmar</option>
                    <option value="HH">The Horus Heresy</option>
                    <option value="KT">Kill Team</option>
                  </select>
                </div>
                <div class="space-y-1.5 md:col-span-2">
                  <label class="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Faction
                    <span class="text-red-500">*</span>
                  </label>
                  <input
                    class="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059]"
                    placeholder="Ex: Space Marines, Xenos, Imperium..."
                    required=""
                    type="text"
                    value="Imperium"
                  />
                </div>
                <div class="space-y-1.5 md:col-span-2">
                  <label class="text-[9px] uppercase text-[#a8a892] tracking-wider block font-semibold">
                    Description
                    <span class="text-red-500">*</span>
                  </label>
                  <textarea
                    class="w-full bg-[#0a0a0b] border border-[#2a2a2a] text-[#e0e0d6] px-3 py-2 focus:outline-none focus:border-[#c5a059] resize-none"
                    placeholder="R&eacute;sumez l'identit&eacute; galactique, tactique ou magique de l'arm&eacute;e..."
                    required=""
                    rows="3"
                  >
                    Les d&eacute;fenseurs ultimes de l'humanit&eacute;.
                    Guerriers g&eacute;n&eacute;tiquement modifi&eacute;s,
                    v&ecirc;tus d'armures &eacute;nerg&eacute;tiques lourdes et
                    arm&eacute;s des redoutables Bolters.
                  </textarea>
                </div>
              </div>
              <div class="pt-4 border-t border-[#2a2a2a] flex justify-end gap-3">
                <button
                  class="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08b47] text-[#0a0a0b] font-serif uppercase font-bold tracking-wider transition cursor-pointer"
                  type="submit"
                >
                  <svg
                    aria-hidden="true"
                    class="lucide lucide-save w-4 h-4 inline mr-2"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewbox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path>
                    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path>
                    <path d="M7 3v4a1 1 0 0 0 1 1h7"></path>
                  </svg>
                  Mettre &agrave; jour la faction
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
