import { CheckCircle, Play, FileText, Zap, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PackCardProps {
  packId: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  gradient: string;
  index: number;
}

export default function PackCard({
  packId,
  title,
  description,
  icon,
  features,
  gradient,
  index,
}: PackCardProps) {
  const navigate = useNavigate();
  return (
    <div
      className="h-full animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative h-full rounded-2xl overflow-hidden border border-primary/30 hover:border-primary/50 transition-all shadow-lg hover:shadow-primary/20 bg-gradient-to-br from-background to-primary/5">
        {/* Decorative floating corner elements */}
        <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border border-primary/10 opacity-40" />
        <div className="absolute -bottom-2 -left-2 w-16 h-16 rounded-lg border border-secondary/10 opacity-30" />

        {/* Gradient top bar */}
        <div className={`h-1 ${gradient}`} />

        {/* Content */}
        <div className="relative p-8 flex flex-col h-full">
          {/* Icon Container */}
          <div className="mb-4 inline-flex w-12 h-12 rounded-lg bg-primary/15 items-center justify-center group-hover:bg-primary/25 transition-all duration-300">
            <div className="text-xl">{icon}</div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-black text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-foreground/70 text-xs mb-6 line-clamp-3 leading-relaxed">
            {description}
          </p>

          {/* Features Section */}
          <div className="space-y-3 mb-6 flex-grow">
            <h4 className="text-[10px] font-black text-primary uppercase tracking-wider opacity-75">
              Incluye:
            </h4>

            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-xs text-foreground">Videos explicativos</p>
                  <p className="text-[10px] text-foreground/60">Paso a paso detallado</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                    <FileText className="w-2.5 h-2.5 text-secondary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-xs text-foreground">PDF con pasos inmediatos</p>
                  <p className="text-[10px] text-foreground/60">Comienza desde el día 1</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Zap className="w-2.5 h-2.5 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-xs text-foreground">Landing page personalizada</p>
                  <p className="text-[10px] text-foreground/60">Lista para vender</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => navigate(`/pack/${packId}`)}
            className="group/btn w-full relative py-2 px-3 rounded-lg font-bold overflow-hidden text-xs text-background transition-all hover:scale-105 active:scale-95"
          >
            <div className={`absolute inset-0 ${gradient} opacity-90 group-hover/btn:opacity-100 transition-opacity`} />
            <div className="relative flex items-center justify-center gap-1.5 group-hover/btn:gap-2 transition-all">
              <span>Acceder al pack</span>
              <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        {/* Border glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none group-hover:shadow-2xl group-hover:shadow-primary/20 transition-shadow" />
      </div>
    </div>
  );
}
