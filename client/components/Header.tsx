import { Zap, Menu, X } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/95 via-background/80 to-transparent backdrop-blur-xl border-b border-border/30">
      {/* Subtle top gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with 3D effect */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-3 group cursor-pointer"
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative"
              style={{
                transformStyle: "preserve-3d",
                transform: "rotateY(0deg) rotateX(0deg)",
                transition: "transform 0.3s ease-out",
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.transform = `rotateY(${x * 20}deg) rotateX(${y * 20}deg)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "rotateY(0deg) rotateX(0deg)";
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-75 group-hover:opacity-100 transition-all" />
              <div className="relative bg-background px-3 py-2 rounded-lg flex items-center space-x-2">
                <Zap className="w-5 h-5 text-primary group-hover:animate-spin" style={{ animationDuration: "1s" }} />
                <span className="font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-lg">
                  AUREN
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { label: "Inicio", action: () => navigate("/") },
              { label: "Habilidades", action: () => navigate("/test-inteligente") },
              { label: "Packs", action: () => {
                navigate("/");
                setTimeout(() => document.getElementById('packs-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
              } },
              { label: "Comunidad", action: () => {} },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="relative text-foreground/70 hover:text-primary font-medium text-sm transition-colors"
              >
                {item.label}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => navigate("/test-inteligente")}
              className="px-6 py-2 font-semibold text-sm rounded-lg bg-gradient-to-r from-primary to-secondary text-background hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Acceso Gratis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative group p-2"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              {isOpen ? (
                <X className="w-6 h-6 text-primary" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-fade-in-down">
            {[
              { label: "Inicio", action: () => { navigate("/"); setIsOpen(false); } },
              { label: "Habilidades", action: () => { navigate("/test-inteligente"); setIsOpen(false); } },
              { label: "Packs", action: () => {
                navigate("/");
                setIsOpen(false);
                setTimeout(() => document.getElementById('packs-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
              } },
              { label: "Comunidad", action: () => setIsOpen(false) },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="block w-full text-left px-4 py-2 text-foreground/70 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { navigate("/test-inteligente"); setIsOpen(false); }}
              className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Acceso Gratis
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
