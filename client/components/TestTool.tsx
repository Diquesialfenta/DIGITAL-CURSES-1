import { useState } from "react";
import { Sparkles, ArrowRight, Zap, CheckCircle2 } from "lucide-react";

interface TestToolProps {
  onRecommendationComplete?: () => void;
}

export default function TestTool({ onRecommendationComplete }: TestToolProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [recommendationReason, setRecommendationReason] = useState<string>("");

  const questions = [
    {
      id: 0,
      question: "¿Qué tipo de tareas prefieres?",
      options: ["Creativas", "Técnicas", "Visuales"],
      icon: "🎨",
    },
    {
      id: 1,
      question: "¿Con quién quieres trabajar?",
      options: ["Negocios locales", "Clientes extranjeros", "Sin preferencia"],
      icon: "🌍",
    },
    {
      id: 2,
      question: "¿Cuánto tiempo disponible tienes?",
      options: ["Poco tiempo", "Tiempo medio", "Mucho tiempo"],
      icon: "⏱️",
    },
  ];

  const packs = {
    "Creación de Logos":
      "Perfecto para desarrollar habilidades creativas y trabajar con múltiples clientes.",
    "Marketing Digital":
      "Ideal para tareas técnicas con alta demanda en negocios que buscan crecer.",
    "Automatización con IA":
      "Excelente para optimizar procesos y entregar soluciones de alto valor.",
    "Edición Profesional de Imágenes":
      "Perfecta para potenciar tareas visuales con demanda constante en el mercado.",
  };

  const getRecommendation = (selectedAnswers: string[]): [string, string] => {
    const taskType = selectedAnswers[0];
    const clientType = selectedAnswers[1];
    const timeAvailable = selectedAnswers[2];

    let recommended = "Marketing Digital";
    let reason =
      "Es la habilidad más versátil que se adapta a tu perfil de preferencias.";

    if (taskType === "Creativas" && clientType !== "Clientes extranjeros") {
      recommended = "Creación de Logos";
      reason =
        "Tu perfil creativo encaja perfecto con diseño de logos para negocios locales. Puedes empezar de inmediato y monetizar rápidamente.";
    } else if (
      taskType === "Creativas" &&
      clientType === "Clientes extranjeros"
    ) {
      recommended = "Creación de Logos";
      reason =
        "Combina tus habilidades creativas con un mercado global de altísima demanda. Los extranjeros pagan mejor por diseño profesional.";
    } else if (
      taskType === "Técnicas" &&
      timeAvailable === "Poco tiempo"
    ) {
      recommended = "Automatización con IA";
      reason =
        "Maximiza tu productividad con mínimo tiempo invertido. La IA automatiza procesos y te permite escalar rápidamente.";
    } else if (taskType === "Técnicas") {
      recommended = "Marketing Digital";
      reason =
        "Tu perfil técnico es ideal para dominar herramientas de marketing y ofrecer servicios valiosos a negocios que buscan crecer.";
    } else if (taskType === "Visuales") {
      recommended = "Edición Profesional de Imágenes";
      reason =
        "Tu inclinación visual se potencia con edición profesional. Hay demanda constante de este servicio en redes sociales y marketing.";
    } else if (
      clientType === "Clientes extranjeros" &&
      timeAvailable === "Mucho tiempo"
    ) {
      recommended = "Marketing Digital";
      reason =
        "Combina tiempo disponible con mercado global. El marketing digital tiene altísima demanda internacionalmente.";
    }

    return [recommended, reason];
  };

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const [pack, reason] = getRecommendation(newAnswers);
      setRecommendation(pack);
      setRecommendationReason(reason);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setRecommendation(null);
    setRecommendationReason("");
  };

  return (
    <div className="w-full relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-gradient-to-tl from-secondary/20 to-transparent blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative max-w-3xl mx-auto z-10">
        <div
          className="text-center mb-16 animate-fade-in-down"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 mb-6">
            <Zap className="w-4 h-4 text-secondary animate-pulse-tech" />
            <span className="text-sm font-bold text-secondary uppercase tracking-wider">
              Test Inteligente
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6">
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Descubre tu Habilidad
            </span>
            <br />
            <span className="text-white">Ideal en 3 Pasos</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-xl mx-auto">
            AUREN analiza tu perfil y te muestra exactamente cuál de nuestros 4 packs es perfecto para ti
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 animate-pulse-glow" />
          
          <div className="relative bg-gradient-to-br from-background via-primary/5 to-background border border-primary/30 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm group-hover:border-primary/50 transition-colors">
            <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary animate-shimmer" />

            <div className="p-8 md:p-12">
              {!recommendation ? (
                <div className="space-y-10">
                  <div className="mb-10 animate-fade-in-down">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <span className="text-4xl">{questions[currentQuestion].icon}</span>
                        <div>
                          <p className="text-sm font-bold text-secondary uppercase tracking-wider">
                            Pregunta {currentQuestion + 1} de {questions.length}
                          </p>
                          <h3 className="text-3xl md:text-4xl font-black text-white mt-1">
                            {questions[currentQuestion].question}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-1">
                        {questions.map((_, idx) => (
                          <div
                            key={idx}
                            className="flex-1 h-1.5 rounded-full bg-primary/20 overflow-hidden"
                          >
                            <div
                              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                              style={{
                                width: idx < currentQuestion ? "100%" : idx === currentQuestion ? "60%" : "0%"
                              }}
                            />
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-foreground/60 text-right">
                        {Math.round(((currentQuestion + 1) / questions.length) * 100)}% completado
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 animate-fade-in-up">
                    {questions[currentQuestion].options.map((option, idx) => (
                      <button
                        key={option}
                        onClick={() => handleAnswer(option)}
                        style={{ animationDelay: `${idx * 100}ms` }}
                        className="group/btn w-full p-4 text-left rounded-xl border-2 border-primary/30 bg-primary/5 hover:bg-primary/20 hover:border-primary/60 transition-all duration-300 animate-fade-in-up hover:scale-105 active:scale-95"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-foreground group-hover/btn:text-primary transition-colors text-lg">
                            {option}
                          </span>
                          <ArrowRight className="w-5 h-5 text-secondary group-hover/btn:text-primary transition-all group-hover/btn:translate-x-1" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-8 animate-scale-in">
                  <div className="relative flex justify-center mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-2xl opacity-50 animate-pulse-glow" />
                    <div className="relative bg-gradient-to-br from-primary to-secondary rounded-full p-6 animate-bounce-slow">
                      <CheckCircle2 className="w-12 h-12 text-background" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-4 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                    ¡Análisis Completado!
                  </h3>

                  <div
                    className="bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/40 rounded-2xl p-8 mb-8 backdrop-blur-sm animate-fade-in-up"
                    style={{ animationDelay: "300ms" }}
                  >
                    <p className="text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                      Tu opción perfecta:
                    </p>
                    <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                      {recommendation}
                    </p>
                    <p className="text-foreground/80 text-lg leading-relaxed">
                      {recommendationReason}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
                    <button
                      onClick={handleReset}
                      className="group relative px-8 py-3 rounded-lg font-bold overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="relative text-background flex items-center justify-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        Conocer este pack
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-8 py-3 rounded-lg font-bold border-2 border-primary/40 text-primary hover:border-primary/80 hover:bg-primary/10 transition-all"
                    >
                      Explorar otros packs
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {recommendation && (
          <p className="text-center text-sm text-foreground/60 mt-8 animate-fade-in" style={{ animationDelay: "500ms" }}>
            Verás todos nuestros packs a continuación para que puedas explorar y elegir el que mejor se adapte a ti
          </p>
        )}
      </div>
    </div>
  );
}
