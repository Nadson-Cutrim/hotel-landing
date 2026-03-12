import { useState } from "react";
import { Menu, ChevronDown, X } from "lucide-react";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-white">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4"
      />

      {/* NAVBAR */}
      <nav className="relative z-20 w-full flex items-center justify-between px-6 lg:px-[120px] py-[16px]">

        {/* LOGO */}
        <div className="flex items-center">
          <svg
            width="36"
            height="24"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M1.04356 6.35771L13.6437 0.666504..." />
          </svg>
        </div>

        {/* LINKS DESKTOP */}
        <div className="hidden lg:flex items-center gap-8 font-manrope text-[14px] font-medium">
          <a className="hover:opacity-80" href="#">Inicio</a>

          <div className="flex items-center gap-1 hover:opacity-80 cursor-pointer">
            Serviços
            <ChevronDown size={16}/>
          </div>

          <a className="hover:opacity-80" href="#">Avaliações</a>
          <a className="hover:opacity-80" href="#">Contate-nos</a>
        </div>

        {/* ACTION BUTTONS */}
        <div className="hidden lg:flex items-center gap-4">

          <button className="px-4 py-2 rounded-lg border border-[#d4d4d4] bg-white text-[#171717] font-manrope font-semibold text-[14px]">
            Entrar
          </button>

          <button className="px-4 py-2 rounded-lg bg-primary text-[#fafafa] font-manrope font-semibold text-[14px] shadow-md hover:brightness-110">
            Comece agora mesmo
          </button>

        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={28} color="white"/>
        </button>

      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black z-30 flex flex-col items-center justify-center gap-8 text-white font-manrope text-xl">

          <button
            className="absolute top-6 right-6"
            onClick={() => setMenuOpen(false)}
          >
            <X size={28}/>
          </button>

          <a href="#">Inicio</a>
          <a href="#">Serviços</a>
          <a href="#">Avaliações</a>
          <a href="#">Contate-nos</a>

        </div>
      )}

      {/* HERO CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center mt-32 px-6">

        {/* TAGLINE */}
        <div className="flex items-center gap-3 h-[38px] px-4 rounded-[10px] bg-[rgba(85,80,110,0.4)] backdrop-blur border border-[rgba(164,132,215,0.5)] font-cabin text-[14px]">

          <span className="bg-primary px-2 py-[2px] rounded-md">
            Novo
          </span>

          Dê as boas-vindas ao Datacore v3.2

        </div>

        {/* HEADLINE */}
        <h1 className="font-serif mt-8 text-5xl lg:text-[96px] leading-[1.1] max-w-[1100px]">
          Reserve já a sua estadia perfeita!{"  "}<br/>
          <span className="italic">e</span> sem complicações
        </h1>

        {/* SUBTEXT */}
        <p className="mt-6 max-w-[662px] text-[18px] font-inter text-white/70">
         Descubra hotéis, resorts e hospedagens cuidadosamente selecionados nos seus destinos favoritos. Aproveite ofertas exclusivas, reservas rápidas e suporte 24 horas por dia, 7 dias por semana.
        </p>

        {/* CTA BUTTONS */}
        <div className="flex gap-4 mt-10 flex-wrap justify-center">

          <button className="px-6 py-3 rounded-[10px] bg-primary text-white font-cabin text-[16px] hover:brightness-110">
            Reserve uma demonstração gratuita
          </button>

          <button className="px-6 py-3 rounded-[10px] bg-darkpurple text-[#f6f7f9] font-cabin text-[16px] hover:brightness-110">
            Comece agora mesmo
          </button>

        </div>

      </div>

    </div>
  );
}