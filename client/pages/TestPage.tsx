import { useState, useEffect } from "react";
import { Sparkles, ArrowRight, Zap, CheckCircle2, ChevronLeft, TrendingUp, Brain, Zap as ZapIcon } from "lucide-react";
import Header from "@/components/Header";
import { useNavigate } from "react-router-dom";

interface UserTestData {
  userId: string;
  answers: string[];
  scores: Record<string, number>;
  recommendation: string | null;
  completedAt: number | null;
}

interface QuestionConfig {
  id: number;
  category: string;
  question: string;
  subtitle?: string;
  options: Array<{
    label: string;
    value: string;
    description?: string;
  }>;
  icon: string;
}

export default function TestPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [recommendationReason, setRecommendationReason] = useState<string>("");
  const [userId, setUserId] = useState<string>("");

  const questions: QuestionConfig[] = [
    {
      id: 0,
      category: "work_type",
      question: "¿Cuál es tu fortaleza natural?",
      subtitle: "Elige lo que mejor describes tu inclinación",
      options: [
        { label: "Creativa", value: "creativa", description: "Diseño, ideas visuales, conceptos únicos" },
        { label: "Técnica", value: "tecnica", description: "Procesos, automatización, soluciones sistemáticas" },
        { label: "Visual", value: "visual", description: "Estética, composición, retoque y edición" },
      ],
      icon: "🎯",
    },
    {
      id: 1,
      category: "experience",
      question: "¿Cuál es tu nivel de experiencia actual?",
      subtitle: "En desarrollo de habilidades digitales",
      options: [
        { label: "Principiante Total", value: "principiante", description: "Sin experiencia previa o muy básica" },
        { label: "Intermedio", value: "intermedio", description: "Tengo nociones pero quiero especializarme" },
        { label: "Avanzado", value: "avanzado", description: "Ya domino una o más habilidades digitales" },
      ],
      icon: "📚",
    },
    {
      id: 2,
      category: "time_available",
      question: "¿Cuánto tiempo disponible tienes?",
      subtitle: "Semanalmente para dedicar a aprender y trabajar",
      options: [
        { label: "5-10 horas", value: "poco", description: "Tiempo muy limitado, necesito eficiencia máxima" },
        { label: "10-20 horas", value: "medio", description: "Equilibro entre trabajo y aprendizaje" },
        { label: "20+ horas", value: "mucho", description: "Puedo dedicar tiempo significativo" },
      ],
      icon: "⏱️",
    },
    {
      id: 3,
      category: "market_focus",
      question: "¿A qué mercado prefieres dirigirte?",
      subtitle: "Considera ingresos y demanda en cada mercado",
      options: [
        { label: "Mercado Local", value: "local", description: "Negocios y emprendedores en tu país" },
        { label: "Mercado Global", value: "global", description: "Clientes internacionales, salarios mayores" },
        { label: "Ambos/Sin Preferencia", value: "ambos", description: "Flexible, adaptarme al mejor cliente" },
      ],
      icon: "🌍",
    },
    {
      id: 4,
      category: "income_goal",
      question: "¿Cuál es tu objetivo de ingresos?",
      subtitle: "Mensualmente como meta inicial",
      options: [
        { label: "$500-1000", value: "bajo", description: "Ingreso complementario o inicial" },
        { label: "$1000-2000", value: "medio", description: "Ingreso principal significativo" },
        { label: "$2000+", value: "alto", description: "Ingresos altos, escalable a tiempo completo" },
      ],
      icon: "💰",
    },
    {
      id: 5,
      category: "learning_style",
      question: "¿Cómo aprendes mejor?",
      subtitle: "Tu preferencia de contenido educativo",
      options: [
        { label: "Paso a Paso Visual", value: "visual", description: "Videotutoriales, guías con imágenes" },
        { label: "Teoría + Práctica", value: "teorica", description: "Entender el porqué, luego aplicar" },
        { label: "Aprendizaje Acelerado", value: "acelerado", description: "Resultados rápidos, lo esencial" },
      ],
      icon: "🧠",
    },
    {
      id: 6,
      category: "technical_comfort",
      question: "¿Con cuánta facilidad dominas herramientas digitales?",
      subtitle: "Tu comodidad con software y plataformas",
      options: [
        { label: "Principiante", value: "low", description: "Necesito instrucciones claras" },
        { label: "Intermedio", value: "medium", description: "Puedo aprender nuevas herramientas" },
        { label: "Avanzado", value: "high", description: "Me adapto rápido a cualquier software" },
      ],
      icon: "⚙️",
    },
  ];

  const packScoring = {
    "Creación de Logos": {
      creativity: 3,
      technical: 1,
      visual: 3,
      beginner: 3,
      medium_time: 2,
      local: 2,
      global: 3,
      medium_income: 3,
      visual_learning: 3,
      medium_comfort: 2,
    },
    "Marketing Digital": {
      creativity: 2,
      technical: 2,
      visual: 2,
      beginner: 2,
      medium_time: 2,
      local: 2,
      global: 3,
      high_income: 3,
      teorica_learning: 3,
      medium_comfort: 3,
    },
    "Automatización con IA": {
      creativity: 1,
      technical: 3,
      visual: 1,
      intermediate: 3,
      poco_time: 3,
      global: 3,
      high_income: 3,
      acelerado_learning: 3,
      high_comfort: 3,
    },
    "Edición Profesional de Imágenes": {
      creativity: 2,
      technical: 2,
      visual: 3,
      beginner: 2,
      medium_time: 3,
      local: 2,
      global: 3,
      medium_income: 2,
      visual_learning: 3,
      low_comfort: 2,
    },
  };

  // Initialize user and load saved progress
  useEffect(() => {
    const initializeUser = () => {
      let userIdentifier = localStorage.getItem("AUREN_USER_ID");
      
      if (!userIdentifier) {
        userIdentifier = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem("AUREN_USER_ID", userIdentifier);
      }
      
      setUserId(userIdentifier);

      // Load saved test data
      const savedData = localStorage.getItem(`AUREN_TEST_${userIdentifier}`);
      if (savedData) {
        try {
          const testData: UserTestData = JSON.parse(savedData);
          setAnswers(testData.answers);
          setScores(testData.scores);
          setCurrentQuestion(testData.answers.length);
          
          if (testData.recommendation) {
            setRecommendation(testData.recommendation);
            setRecommendationReason(getRecommendationReason(testData.recommendation, testData.answers));
          }
        } catch (error) {
          console.error("Error loading saved test data:", error);
        }
      }
    };

    initializeUser();
  }, []);

  const calculateScores = (selectedAnswers: string[]): Record<string, number> => {
    const newScores: Record<string, number> = {
      "Creación de Logos": 0,
      "Marketing Digital": 0,
      "Automatización con IA": 0,
      "Edición Profesional de Imágenes": 0,
    };

    if (selectedAnswers[0] === "creativa") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].creativity || 0);
      });
    } else if (selectedAnswers[0] === "tecnica") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].technical || 0);
      });
    } else if (selectedAnswers[0] === "visual") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].visual || 0);
      });
    }

    if (selectedAnswers[1] === "principiante") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].beginner || 0);
      });
    } else if (selectedAnswers[1] === "intermedio") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].intermediate || 0);
      });
    }

    if (selectedAnswers[2] === "poco") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].poco_time || 0);
      });
    } else if (selectedAnswers[2] === "medio") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].medium_time || 0);
      });
    }

    if (selectedAnswers[3] === "local") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].local || 0);
      });
    } else if (selectedAnswers[3] === "global") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].global || 0);
      });
    }

    if (selectedAnswers[4] === "bajo") {
      // neutral scoring
    } else if (selectedAnswers[4] === "medio") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].medium_income || 0);
      });
    } else if (selectedAnswers[4] === "alto") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].high_income || 0);
      });
    }

    if (selectedAnswers[5] === "visual") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].visual_learning || 0);
      });
    } else if (selectedAnswers[5] === "teorica") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].teorica_learning || 0);
      });
    } else if (selectedAnswers[5] === "acelerado") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].acelerado_learning || 0);
      });
    }

    if (selectedAnswers[6] === "low") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].low_comfort || 0);
      });
    } else if (selectedAnswers[6] === "medium") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].medium_comfort || 0);
      });
    } else if (selectedAnswers[6] === "high") {
      Object.keys(newScores).forEach(pack => {
        newScores[pack] += (packScoring[pack as keyof typeof packScoring].high_comfort || 0);
      });
    }

    return newScores;
  };

  const getRecommendationReason = (pack: string, selectedAnswers: string[]): string => {
    const workType = selectedAnswers[0];
    const experience = selectedAnswers[1];
    const timeAvailable = selectedAnswers[2];
    const market = selectedAnswers[3];
    const income = selectedAnswers[4];

    const reasons: Record<string, string> = {
      "Creación de Logos": `Tu perfil ${workType === "creativa" ? "creativo" : workType === "visual" ? "visual" : "versátil"} se alinea perfectamente con el diseño de logos. ${experience === "principiante" ? "Es ideal para comenzar sin experiencia previa, con demanda constante." : "Puedes especializarte y alcanzar máxima rentabilidad."} ${market === "global" ? "El mercado global paga significativamente mejor por diseño profesional." : "Hay abundancia de negocios locales que necesitan identidad visual."}`,
      
      "Marketing Digital": `El marketing digital es la habilidad más versátil y demandada actualmente. ${experience === "principiante" ? "Puedes aprender desde cero con guías paso a paso." : "Tu experiencia te permite especializarte en estrategias avanzadas."} ${market === "global" ? "La demanda internacional es exponencial, con precios 3-5x más altos." : "Cualquier negocio local necesita marketing para crecer."} ${income === "alto" ? "Es una de las habilidades con mayor potencial de ingresos escalables." : ""}`,
      
      "Automatización con IA": `Para quien busca máxima eficiencia y productividad. ${timeAvailable === "poco" ? "Perfecta para trabajar menos pero ganar más, automatizando procesos." : "Escalable ilimitadamente una vez dominas los sistemas."} ${experience === "intermedio" || experience === "avanzado" ? "Tu experiencia técnica es esencial para dominar esta habilidad premium." : "La IA simplifica el proceso, permitiendo que principiantes logren resultados avanzados."} ${income === "alto" ? "Las soluciones de automatización se venden a precios premium, $3000+ por proyecto." : ""}`,
      
      "Edición Profesional de Imágenes": `Tu inclinación visual es perfecta para este pack de alto potencial. ${experience === "principiante" ? "Herramientas modernas hacen que cualquiera logre resultados profesionales rápidamente." : "Puedes crear trabajos de nivel experto."} ${market === "global" ? "Influencers, marcas y agencias internacionales buscan editores de calidad constantemente." : "Las redes sociales y negocios locales siempre necesitan contenido visual impactante."} ${timeAvailable === "medio" ? "Perfecto para trabajar a tu ritmo, con demanda flexible según tu disponibilidad." : ""}`,
    };

    return reasons[pack] || "Este pack es ideal para tu perfil profesional y objetivos.";
  };

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const newScores = calculateScores(newAnswers);
      setScores(newScores);
      
      const bestPack = Object.keys(newScores).reduce((a, b) =>
        newScores[a] > newScores[b] ? a : b
      );
      
      setRecommendation(bestPack);
      setRecommendationReason(getRecommendationReason(bestPack, newAnswers));
      
      // Save to localStorage
      if (userId) {
        const testData: UserTestData = {
          userId,
          answers: newAnswers,
          scores: newScores,
          recommendation: bestPack,
          completedAt: Date.now(),
        };
        localStorage.setItem(`AUREN_TEST_${userId}`, JSON.stringify(testData));
      }
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setScores({});
    setRecommendation(null);
    setRecommendationReason("");
    
    // Clear saved data
    if (userId) {
      localStorage.removeItem(`AUREN_TEST_${userId}`);
    }
  };

  const handleNavigateToHome = () => {
    navigate("/");
  };

  const handleNavigateToPack = () => {
    navigate("/");
  };

  const progressPercent = Math.round(((currentQuestion) / questions.length) * 100);

  return (
    <div className="w-full overflow-hidden min-h-screen">
      <Header />

      {/* Main Test Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 pt-28 overflow-hidden">
        {/* Subtle Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        </div>

        {/* Back Button */}
        <button
          onClick={handleNavigateToHome}
          className="absolute top-28 left-4 md:left-8 flex items-center gap-2 px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/5 hover:bg-primary/20 hover:border-primary/60 transition-all text-xs font-bold text-primary z-20"
        >
          <ChevronLeft className="w-3 h-3" />
          Volver
        </button>

        {/* Main Content */}
        <div className="relative max-w-2xl mx-auto z-10 w-full">
          {/* Section Header */}
          {!recommendation && (
            <div className="text-center mb-12 animate-fade-in-down">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 mb-4">
                <Brain className="w-3 h-3 text-secondary" />
                <span className="text-[9px] font-bold text-secondary uppercase tracking-wider">
                  Test Inteligente Personalizado
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-foreground mb-2">
                <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                  Descubre tu Camino
                </span>
              </h1>
              <p className="text-xs text-foreground/70 max-w-xl mx-auto">
                7 preguntas personalizadas para encontrar la habilidad digital más rentable para ti
              </p>
            </div>
          )}

          {/* Test Card */}
          <div className="relative group mb-6">
            <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary rounded-2xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            
            <div className="relative bg-gradient-to-br from-background via-secondary/5 to-background border border-secondary/30 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm group-hover:border-secondary/50 transition-colors">
              <div className="h-0.5 bg-gradient-to-r from-secondary via-primary to-secondary" />

              <div className="p-6 md:p-10">
                {!recommendation ? (
                  <div className="space-y-8">
                    {/* Question Header */}
                    <div className="animate-fade-in-down">
                      <div className="flex items-start gap-3 mb-4">
                        <span className="text-2xl flex-shrink-0">{questions[currentQuestion].icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-bold text-secondary uppercase tracking-widest mb-1">
                            Pregunta {currentQuestion + 1} de {questions.length}
                          </p>
                          <h2 className="text-2xl md:text-3xl font-black text-white">
                            {questions[currentQuestion].question}
                          </h2>
                          {questions[currentQuestion].subtitle && (
                            <p className="text-xs text-foreground/60 mt-2">{questions[currentQuestion].subtitle}</p>
                          )}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex gap-1.5">
                          {questions.map((_, idx) => (
                            <div
                              key={idx}
                              className="flex-1 h-1.5 rounded-full bg-secondary/20 overflow-hidden"
                            >
                              <div
                                className="h-full bg-gradient-to-r from-secondary to-primary transition-all duration-500"
                                style={{
                                  width: idx < currentQuestion ? "100%" : idx === currentQuestion ? "100%" : "0%"
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-foreground/50">Analizando tu perfil</span>
                          <span className="text-[10px] font-bold text-secondary">{progressPercent}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Answer Options */}
                    <div className="space-y-3 animate-fade-in-up">
                      {questions[currentQuestion].options.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(option.value)}
                          className="w-full p-4 text-left rounded-lg border-2 border-secondary/30 bg-secondary/5 hover:bg-secondary/15 hover:border-secondary/50 transition-all group/btn"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-foreground text-sm">
                                {option.label}
                              </p>
                              {option.description && (
                                <p className="text-[11px] text-foreground/60 mt-0.5">{option.description}</p>
                              )}
                            </div>
                            <div className="p-1.5 rounded-lg bg-secondary/20 group-hover/btn:bg-secondary/40 transition-all flex-shrink-0 mt-0.5">
                              <ArrowRight className="w-4 h-4 text-secondary" />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-6 animate-scale-in">
                    {/* Success Icon */}
                    <div className="flex justify-center mb-4">
                      <div className="bg-gradient-to-br from-secondary to-primary rounded-full p-5">
                        <CheckCircle2 className="w-10 h-10 text-background" />
                      </div>
                    </div>

                    {/* Completion Message */}
                    <div>
                      <h2 className="text-3xl md:text-4xl font-black text-foreground mb-1">
                        ¡Listo!
                      </h2>
                      <p className="text-sm text-foreground/60">Tu recomendación personalizada</p>
                    </div>

                    {/* Recommendation Card */}
                    <div className="bg-secondary/15 border-2 border-secondary/30 rounded-xl p-6 animate-fade-in-up">
                      <p className="text-[11px] font-bold text-secondary uppercase tracking-widest mb-3">
                        Tu Opción Perfecta
                      </p>
                      <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent mb-4">
                        {recommendation}
                      </p>
                      <p className="text-foreground/80 text-sm leading-relaxed max-w-xl mx-auto">
                        {recommendationReason}
                      </p>
                    </div>

                    {/* Info Text */}
                    <p className="text-xs text-foreground/60 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                      Tu análisis se mantiene privado y seguro. Acceso disponible en cualquier momento.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
                      <button
                        onClick={handleNavigateToPack}
                        className="group relative px-8 py-3 rounded-lg font-bold text-sm overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-90 group-hover:opacity-100 group-hover:shadow-lg group-hover:shadow-secondary/50 transition-all" />
                        <div className="relative text-background flex items-center justify-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Explorar este pack
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                      <button
                        onClick={handleReset}
                        className="px-8 py-3 rounded-lg font-bold text-sm border-2 border-secondary/40 text-secondary hover:border-secondary/80 hover:bg-secondary/10 transition-all"
                      >
                        Hacer Test Nuevamente
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Help Text */}
          {!recommendation && (
            <p className="text-center text-xs text-foreground/60 mt-6 animate-fade-in" style={{ animationDelay: "400ms" }}>
              Tus respuestas se analizan de forma privada. Cero datos personales recopilados.
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-background/50 border-t border-secondary/20 py-8 px-4 mt-12">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        <div className="relative max-w-6xl mx-auto z-10">
          <div className="text-center text-xs text-foreground/50">
            <p>© 2024 AUREN - Test Inteligente. Datos seguros y privados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
