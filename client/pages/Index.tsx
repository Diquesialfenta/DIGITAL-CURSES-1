import {
  Sparkles,
  Palette,
  TrendingUp,
  Zap,
  Image,
  ArrowRight,
  Rocket,
  Users,
  Grid3x3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import PackCard from "@/components/PackCard";

export default function Index() {
  const navigate = useNavigate();

  const packs = [
    {
      packId: "creacion-logos",
      title: "Creación de Logos",
      description:
        "Diseña logos profesionales para empresas y emprendedores que necesitan identidad visual de calidad.",
      icon: <Palette className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-pink-500 to-rose-500",
    },
    {
      packId: "marketing-digital",
      title: "Marketing Digital",
      description:
        "Domina las estrategias de marketing que hacen crecer negocios en el mundo digital actual.",
      icon: <TrendingUp className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-blue-500 to-cyan-500",
    },
    {
      packId: "automatizacion-ia",
      title: "Automatización con IA",
      description:
        "Utiliza IA para automatizar procesos y ofrecer soluciones de alto valor a empresas.",
      icon: <Zap className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-purple-500 to-indigo-500",
    },
    {
      packId: "edicion-imagenes",
      title: "Edición Profesional de Imágenes",
      description:
        "Edita imágenes con herramientas profesionales para crear contenido visual de impacto.",
      icon: <Image className="w-8 h-8" />,
      gradient: "bg-gradient-to-r from-orange-500 to-amber-500",
    },
  ];

  return (
    <div className="w-full overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden pt-32">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          {/* Left side floating elements */}
          <div className="absolute left-4 top-1/4 w-32 h-32 rounded-full border-2 border-primary/20 opacity-40 animate-spin" style={{ animationDuration: "20s" }} />
          <div className="absolute left-16 top-2/3 w-20 h-20 rounded-lg border border-secondary/30 opacity-30" style={{ animation: "float 6s ease-in-out infinite" }} />
          <div className="absolute left-8 top-1/2 w-16 h-16 rounded-full border border-primary/25 opacity-20" style={{ animation: "float 8s ease-in-out infinite", animationDelay: "2s" }} />

          {/* Right side floating elements */}
          <div className="absolute right-4 top-1/3 w-40 h-40 rounded-full border-2 border-secondary/15 opacity-30" style={{ animation: "float 10s ease-in-out infinite", animationDelay: "1s" }} />
          <div className="absolute right-20 bottom-1/4 w-24 h-24 rounded-lg border border-primary/20 opacity-25" style={{ animation: "float 7s ease-in-out infinite", animationDelay: "3s" }} />
          <div className="absolute right-8 top-2/3 w-28 h-28 border-2 border-primary/15 opacity-20" style={{ animation: "float 12s ease-in-out infinite", animationDelay: "1.5s" }} />

          {/* Center decorative pulse rings */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-primary/5" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-secondary/5" style={{ animation: "subtle-glow 3s ease-in-out infinite" }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Top Badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/30 mb-6 backdrop-blur-sm hover:border-primary/50 transition-colors animate-fade-in-down"
          >
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
              Powered by AI
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight animate-fade-in-down">
            <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Domina
            </span>
            <span className="block text-white">
              Habilidades Digitales
            </span>
            <span className="block bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent">
              Rentables
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-sm text-foreground/70 max-w-2xl mx-auto mb-10 animate-fade-in-up leading-relaxed"
            style={{ animationDelay: "300ms" }}
          >
            AUREN es tu <span className="text-primary font-bold">IA personalizada</span> que te guía hacia una carrera digital rentable. <span className="text-secondary font-bold">Sin experiencia previa.</span> Resultados desde el día 1.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up">
            <button
              onClick={() => navigate("/test-inteligente")}
              className="px-6 py-3 rounded-lg font-bold text-sm bg-gradient-to-r from-primary to-secondary text-background hover:shadow-lg hover:shadow-primary/40 transition-all"
            >
              Descubre tu habilidad ideal
            </button>
            <button
              onClick={() => document.getElementById('packs-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 rounded-lg font-bold text-sm border-2 border-primary/40 text-primary hover:bg-primary/10 hover:border-primary/60 transition-all"
            >
              Explorar todos
            </button>
          </div>

          {/* Income Potential Stats */}
          <div className="mt-16 pt-12 border-t border-primary/20 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Main Income Card */}
              <div
                className="relative group md:col-span-1 animate-fade-in-up"
                style={{ animationDelay: "500ms" }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200 rounded-2xl" />
                <div className="relative bg-background rounded-2xl p-8 border border-primary/20 group-hover:border-primary/60 transition-all">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-widest text-foreground/60 font-bold mb-2">Potencial Mensual</p>
                    <div className="mb-2">
                      <p className="text-5xl md:text-6xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        $2,000
                      </p>
                      <p className="text-sm text-foreground/70 mt-1">Hasta el primer mes</p>
                    </div>
                    <div className="mt-6 pt-6 border-t border-primary/20">
                      <p className="text-2xl font-bold text-primary mb-1">$1,200</p>
                      <p className="text-xs text-foreground/60">Ingreso Promedio Mensual</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline Card */}
              <div
                className="relative group md:col-span-1 animate-fade-in-up"
                style={{ animationDelay: "600ms" }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary via-primary to-secondary opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200 rounded-2xl" />
                <div className="relative bg-background rounded-2xl p-8 border border-secondary/20 group-hover:border-secondary/60 transition-all">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-secondary/30 to-primary/30 mb-4 mx-auto">
                      <Rocket className="w-8 h-8 text-secondary" />
                    </div>
                    <p className="text-xs uppercase tracking-widest text-foreground/60 font-bold mb-2">Tiempo a Resultados</p>
                    <p className="text-5xl md:text-6xl font-black text-secondary mb-2">30</p>
                    <p className="text-sm text-foreground/70">Días para alcanzar tu potencial</p>
                    <div className="mt-6 pt-6 border-t border-secondary/20">
                      <p className="text-xs text-foreground/60 leading-relaxed">Sin experiencia previa. Resultados verificables.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits Card */}
              <div
                className="relative group md:col-span-1 animate-fade-in-up"
                style={{ animationDelay: "700ms" }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200 rounded-2xl" />
                <div className="relative bg-background rounded-2xl p-8 border border-primary/20 group-hover:border-primary/60 transition-all">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 mb-4 mx-auto">
                      <TrendingUp className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-xs uppercase tracking-widest text-foreground/60 font-bold mb-3">Lo que consigues</p>
                    <div className="space-y-2 text-left">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-foreground/80">Libertad Financiera</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-foreground/80">Flexible y Remoto</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-foreground/80">Escalable a ∞</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packs Section with Grid Layout */}
      <section id="packs-section" className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-secondary/5 pointer-events-none">
          {/* Decorative floating elements */}
          <div className="absolute left-8 top-16 w-32 h-32 rounded-full border border-primary/10 opacity-20" style={{ animation: "float 10s ease-in-out infinite" }} />
          <div className="absolute right-12 top-32 w-24 h-24 border-2 border-secondary/10 opacity-15 rounded-lg" style={{ animation: "float 8s ease-in-out infinite", animationDelay: "2s" }} />
          <div className="absolute left-1/4 bottom-16 w-40 h-40 rounded-full border border-primary/5 opacity-10" style={{ animation: "float 12s ease-in-out infinite", animationDelay: "1s" }} />
          <div className="absolute right-1/3 bottom-20 w-28 h-28 border-2 border-secondary/8 opacity-10 rounded-lg" style={{ animation: "float 9s ease-in-out infinite", animationDelay: "3s" }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto z-10">
          {/* Section Header */}
          <div
            className="text-center mb-20 animate-fade-in-up"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-4">
              <Grid3x3 className="w-3 h-3 text-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-wider">
                Nuestro Catálogo
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                4 Caminos
              </span>
              <br />
              <span className="text-white">Hacia tu Libertad Financiera</span>
            </h2>
            <p className="text-sm text-foreground/70 max-w-2xl mx-auto">
              Cada pack es un sistema completo con videos, PDF guía y landing personalizada para monetizar desde el primer día
            </p>
          </div>

          {/* Packs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {packs.map((pack, idx) => (
              <PackCard
                key={pack.packId}
                packId={pack.packId}
                title={pack.title}
                description={pack.description}
                icon={pack.icon}
                features={[
                  "Videos explicativos",
                  "PDF con pasos inmediatos",
                  "Landing page personalizada",
                ]}
                gradient={pack.gradient}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Features with Cyberpunk Style */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(-45deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:50px_50px]">
          {/* Animated decorative corners */}
          <div className="absolute top-8 left-4 w-48 h-48 rounded-full border border-primary/10 opacity-20" style={{ animation: "float 10s ease-in-out infinite" }} />
          <div className="absolute bottom-12 right-8 w-56 h-56 rounded-full border-2 border-secondary/10 opacity-15" style={{ animation: "float 12s ease-in-out infinite", animationDelay: "2s" }} />
          <div className="absolute top-1/3 right-4 w-32 h-32 rounded-lg border border-primary/15 opacity-10" style={{ animation: "float 8s ease-in-out infinite", animationDelay: "1s" }} />
        </div>

        <div className="relative max-w-6xl mx-auto z-10">
          <div
            className="text-center mb-16 animate-fade-in-up"
          >
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Próximas Expansiones
              </span>
            </h2>
            <p className="text-sm text-foreground/70 max-w-2xl mx-auto">
              El ecosistema AUREN continúa creciendo con nuevas herramientas diseñadas para amplificar tus resultados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* AUREN PRIME */}
            <div
              className="relative group animate-fade-in-left"
              style={{ animationDelay: "200ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/0 to-secondary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border-2 border-gradient-to-br from-primary/50 to-secondary/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" style={{
                backgroundImage: 'linear-gradient(135deg, rgba(168,85,247,0.1) 0%, rgba(34,211,238,0.05) 100%)'
              }} />
              
              <div className="relative bg-gradient-to-br from-background to-primary/5 border border-primary/20 rounded-2xl p-8 group-hover:border-primary/50 transition-all hover:-translate-y-2">
                <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 items-center justify-center mb-6 group-hover:from-primary/50 group-hover:to-secondary/50 transition-all">
                  <Users className="w-7 h-7 text-primary animate-pulse-tech" />
                </div>
                
                <h3 className="text-xl font-black text-foreground mb-2">
                  AUREN <span className="text-primary">PRIME</span>
                </h3>

                <p className="text-xs text-foreground/70 mb-4 leading-relaxed">
                  Suscripción mensual con asesoramiento profesional 1-1, acceso a oportunidades internas exclusivas y comunidad privada de emprendedores digitales
                </p>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/40">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-bold text-primary">Muy pronto</span>
                </div>
              </div>
            </div>

            {/* AUREN PARTNERS */}
            <div
              className="relative group animate-fade-in-right"
              style={{ animationDelay: "300ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-secondary/0 to-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border-2 border-gradient-to-br from-secondary/50 to-primary/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" style={{
                backgroundImage: 'linear-gradient(135deg, rgba(34,211,238,0.1) 0%, rgba(168,85,247,0.05) 100%)'
              }} />
              
              <div className="relative bg-gradient-to-br from-background to-secondary/5 border border-secondary/20 rounded-2xl p-8 group-hover:border-secondary/50 transition-all hover:-translate-y-2">
                <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/30 to-primary/30 items-center justify-center mb-6 group-hover:from-secondary/50 group-hover:to-primary/50 transition-all">
                  <Rocket className="w-7 h-7 text-secondary animate-pulse-tech" />
                </div>
                
                <h3 className="text-3xl font-black text-foreground mb-3">
                  AUREN <span className="text-secondary">PARTNERS</span>
                </h3>
                
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  Sistema de afiliados de alto rendimiento donde ganas comisiones por cada usuario que refierases a nuestros packs y servicios premium
                </p>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/20 border border-secondary/40">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse-tech" />
                  <span className="text-sm font-bold text-secondary">Muy pronto</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section with Gradient */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-3xl" />
        <div className="absolute inset-0 border-y border-primary/30" />
        
        <div className="relative max-w-3xl mx-auto text-center z-10 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Transforma tu vida
            </span>
            <br />
            hoy mismo
          </h2>
          
          <p className="text-lg text-foreground/80 mb-10 max-w-xl mx-auto leading-relaxed">
            AUREN es el único sistema que te muestra exactamente cuál es tu habilidad digital más rentable en 3 simples pasos
          </p>
          
          <button
            onClick={() => navigate("/test-inteligente")}
            className="group relative px-12 py-5 rounded-lg font-bold text-lg overflow-hidden inline-flex items-center gap-3 hover:scale-105 transition-transform"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-90 group-hover:opacity-100 group-hover:shadow-2xl group-hover:shadow-primary/60 transition-all" />
            <div className="relative text-background flex items-center gap-3">
              <Zap className="w-6 h-6 animate-pulse-tech" />
              Acceso Gratuito Ahora
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-background/50 border-t border-primary/20 py-12 px-4">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        <div className="relative max-w-6xl mx-auto z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-primary/20">
            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                AUREN
              </h4>
              <p className="text-sm text-foreground/60">Tu guía en habilidades digitales rentables</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">Packs</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Test Gratis</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Recursos</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Comunidad</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Soporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contacto</a></li>
              </ul>
            </div>
          </div>
          
          <div className="text-center text-sm text-foreground/50">
            <p>© 2024 AUREN - Powered by AI. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
