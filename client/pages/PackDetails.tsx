import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Check, Zap, Users, Clock, Gift, CreditCard, Lock, AlertCircle } from "lucide-react";
import Header from "@/components/Header";

const PACK_DATA = {
  "creacion-logos": {
    title: "Creación de Logos",
    description: "Diseña logos profesionales para empresas y emprendedores que necesitan identidad visual de calidad.",
    icon: "🎨",
    gradient: "from-pink-500 to-rose-500",
    price: 39,
    color: "pink",
  },
  "marketing-digital": {
    title: "Marketing Digital",
    description: "Domina las estrategias de marketing que hacen crecer negocios en el mundo digital actual.",
    icon: "📈",
    gradient: "from-blue-500 to-cyan-500",
    price: 39,
    color: "blue",
  },
  "automatizacion-ia": {
    title: "Automatización con IA",
    description: "Utiliza IA para automatizar procesos y ofrecer soluciones de alto valor a empresas.",
    icon: "⚡",
    gradient: "from-purple-500 to-indigo-500",
    price: 39,
    color: "purple",
  },
  "edicion-imagenes": {
    title: "Edición Profesional de Imágenes",
    description: "Edita imágenes con herramientas profesionales para crear contenido visual de impacto.",
    icon: "🖼️",
    gradient: "from-orange-500 to-amber-500",
    price: 39,
    color: "orange",
  },
};

type PackKey = keyof typeof PACK_DATA;

export default function PackDetails() {
  const { packId } = useParams<{ packId: string }>();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<"single" | "monthly">("single");
  const [paymentMethod, setPaymentMethod] = useState<string>("credit-card");
  const [isProcessing, setIsProcessing] = useState(false);

  const pack = packId && PACK_DATA[packId as PackKey] ? PACK_DATA[packId as PackKey] : null;

  if (!pack) {
    return (
      <div className="w-full overflow-hidden min-h-screen">
        <Header />
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 pt-32">
          <div className="text-center">
            <h1 className="text-4xl font-black text-foreground mb-4">Pack no encontrado</h1>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-primary text-background rounded-lg font-bold hover:opacity-90"
            >
              Volver a inicio
            </button>
          </div>
        </section>
      </div>
    );
  }

  const colorClasses = {
    pink: "from-pink-500 to-rose-500 border-pink-500 text-pink-500 bg-pink-500",
    blue: "from-blue-500 to-cyan-500 border-blue-500 text-blue-500 bg-blue-500",
    purple: "from-purple-500 to-indigo-500 border-purple-500 text-purple-500 bg-purple-500",
    orange: "from-orange-500 to-amber-500 border-orange-500 text-orange-500 bg-orange-500",
  };

  const currentColor = colorClasses[pack.color as keyof typeof colorClasses];

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Aquí se integraría con Stripe u otro procesador de pagos
      alert(`Pago de $${selectedPlan === "single" ? pack.price : 29.9} procesado correctamente`);
    } catch (error) {
      alert("Error al procesar el pago");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full overflow-hidden min-h-screen">
      <Header />

      {/* Background */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 pt-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-32 left-4 md:left-8 flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/30 bg-primary/5 hover:bg-primary/20 hover:border-primary/60 transition-all text-sm font-bold text-primary z-20"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver
        </button>

        <div className="relative max-w-7xl mx-auto z-10 w-full">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-down">
            <h1 className="text-3xl md:text-4xl font-black text-foreground mb-4">
              {pack.title}
            </h1>
            <p className="text-sm text-foreground/70 max-w-2xl mx-auto">
              {pack.description}
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {/* Left - Plan Selection */}
            <div className="lg:col-span-2 space-y-8">
              {/* Plan Cards */}
              <div className="space-y-4">
                <h2 className="text-lg font-black text-foreground mb-4">Elige tu plan</h2>

                {/* Single Purchase */}
                <button
                  onClick={() => setSelectedPlan("single")}
                  className={`w-full relative group rounded-2xl overflow-hidden transition-all ${
                    selectedPlan === "single" ? "ring-2 ring-primary scale-105" : ""
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${pack.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
                  <div className="relative border-2 border-primary/40 group-hover:border-primary/60 rounded-2xl p-8 bg-background/40 backdrop-blur-sm transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-black text-foreground mb-1">
                          Acceso de por vida
                        </h3>
                        <p className="text-xs text-foreground/70">Una sola compra, acceso permanente</p>
                      </div>
                      <div className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all ${
                        selectedPlan === "single" 
                          ? `border-primary bg-primary` 
                          : "border-primary/30"
                      }`}>
                        {selectedPlan === "single" && <Check className="w-4 h-4 text-background" />}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-3 text-foreground/80">
                        <Zap className="w-5 h-5 text-primary" />
                        <span className="text-sm">3 horas de contenido</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground/80">
                        <Gift className="w-5 h-5 text-primary" />
                        <span className="text-sm">Actualizado semanalmente</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground/80">
                        <Users className="w-5 h-5 text-primary" />
                        <span className="text-sm">Acceso a comunidad</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground/80">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="text-sm">Soporte prioritario</span>
                      </div>
                    </div>

                    <div className="text-4xl font-black text-primary">
                      ${pack.price}
                      <span className="text-sm text-foreground/60 font-normal ml-2">pago único</span>
                    </div>
                  </div>
                </button>

                {/* Monthly Subscription */}
                <button
                  onClick={() => setSelectedPlan("monthly")}
                  className={`w-full relative group rounded-2xl overflow-hidden transition-all ${
                    selectedPlan === "monthly" ? "ring-2 ring-secondary scale-105" : ""
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 to-primary/50 opacity-10 group-hover:opacity-20 transition-opacity" />
                  <div className="relative border-2 border-secondary/40 group-hover:border-secondary/60 rounded-2xl p-8 bg-background/40 backdrop-blur-sm transition-all">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/20 border border-secondary/40 rounded-full mb-4">
                      <span className="text-xs font-bold text-secondary uppercase tracking-wider">Más popular</span>
                    </div>

                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-black text-foreground mb-2">
                          Plan Premium Mensual
                        </h3>
                        <p className="text-foreground/70">IA especializada + Profesional dedicado</p>
                      </div>
                      <div className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all ${
                        selectedPlan === "monthly" 
                          ? `border-secondary bg-secondary` 
                          : "border-secondary/30"
                      }`}>
                        {selectedPlan === "monthly" && <Check className="w-4 h-4 text-background" />}
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-foreground">Acceso a todos los packs</p>
                          <p className="text-sm text-foreground/60">Videos, PDF y landing pages</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-foreground">IA especializada</p>
                          <p className="text-sm text-foreground/60">Personalizada en tu sector</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-foreground">Profesional disponible 24/7</p>
                          <p className="text-sm text-foreground/60">Atención y mentoría personalizada</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-foreground">Trabajos asegurados</p>
                          <p className="text-sm text-foreground/60">Freelances según tu especialidad</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-foreground">Comunidad Premium</p>
                          <p className="text-sm text-foreground/60">Networking exclusivo</p>
                        </div>
                      </div>
                    </div>

                    <div className="text-4xl font-black text-secondary">
                      $29.90
                      <span className="text-sm text-foreground/60 font-normal ml-2">/mes</span>
                    </div>
                  </div>
                </button>
              </div>

              {/* What's Included */}
              <div className="mt-12 pt-12 border-t border-primary/20">
                <h3 className="text-2xl font-black text-foreground mb-6">Qué incluye</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Videos Explicativos",
                      description: "Contenido paso a paso con instrucciones claras",
                      icon: "🎥",
                    },
                    {
                      title: "PDF Guía Inmediata",
                      description: "Documentos descargables para empezar desde el día 1",
                      icon: "📄",
                    },
                    {
                      title: "Landing Page Personalizada",
                      description: "Diseño único listo para empezar a vender",
                      icon: "🌐",
                    },
                    {
                      title: "Acceso de Por Vida",
                      description: "Una compra, acceso permanente a todo el contenido",
                      icon: "∞",
                    },
                    {
                      title: "Comunidad Privada",
                      description: "Conecta con otros emprendedores en tu nicho",
                      icon: "👥",
                    },
                    {
                      title: "Actualizaciones Semanales",
                      description: "Nuevo contenido y recursos cada semana",
                      icon: "📦",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors"
                    >
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <h4 className="font-bold text-sm text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-foreground/60">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Checkout */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                {/* Checkout Card */}
                <div className="relative group">
                  <div className={`absolute -inset-1 bg-gradient-to-br ${pack.gradient} rounded-2xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity`} />
                  <div className={`relative border-2 border-primary/30 rounded-2xl p-8 bg-background/50 backdrop-blur-sm`}>
                    <h3 className="text-xl font-black text-foreground mb-6">Resumen</h3>

                    {/* Order Summary */}
                    <div className="space-y-4 pb-6 border-b border-primary/20">
                      <div className="flex justify-between items-center">
                        <span className="text-foreground/70">Pack: {pack.title}</span>
                        <span className="font-bold text-foreground">${selectedPlan === "single" ? pack.price : 29.9}</span>
                      </div>
                      {selectedPlan === "monthly" && (
                        <div className="flex justify-between items-center text-sm text-foreground/60">
                          <span>Billing cicle: Mensual</span>
                        </div>
                      )}
                    </div>

                    {/* Total */}
                    <div className="py-6 border-b border-primary/20">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-foreground/70">Subtotal</span>
                        <span className="font-bold">${selectedPlan === "single" ? pack.price : 29.9}</span>
                      </div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-foreground/70">Impuestos</span>
                        <span className="font-bold">Calculados en checkout</span>
                      </div>
                      <div className="flex justify-between items-center pt-4">
                        <span className="text-lg font-black text-foreground">Total</span>
                        <span className="text-2xl font-black text-primary">${selectedPlan === "single" ? pack.price : 29.9}</span>
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="mt-6 space-y-3">
                      <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Método de pago</h4>

                      {[
                        { id: "credit-card", label: "Tarjeta de crédito/débito", icon: "💳" },
                        { id: "paypal", label: "PayPal", icon: "🅿️" },
                        { id: "apple-pay", label: "Apple Pay", icon: "🍎" },
                        { id: "google-pay", label: "Google Pay", icon: "🔵" },
                        { id: "crypto", label: "Criptomonedas", icon: "₿" },
                      ].map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all ${
                            paymentMethod === method.id
                              ? "border-primary bg-primary/10"
                              : "border-primary/20 hover:border-primary/40"
                          }`}
                        >
                          <span className="text-xl">{method.icon}</span>
                          <span className="flex-1 text-left font-medium text-sm text-foreground">
                            {method.label}
                          </span>
                          {paymentMethod === method.id && (
                            <Check className="w-5 h-5 text-primary" />
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Checkout Button */}
                    <button
                      onClick={handlePayment}
                      disabled={isProcessing}
                      className="w-full mt-6 relative group/btn px-6 py-4 rounded-lg font-black text-lg overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${pack.gradient} opacity-90 group-hover/btn:opacity-100 group-disabled/btn:opacity-70 transition-opacity`} />
                      <div className="relative text-background flex items-center justify-center gap-2">
                        <Lock className="w-5 h-5" />
                        {isProcessing ? "Procesando..." : `Pagar $${selectedPlan === "single" ? pack.price : 29.9}`}
                      </div>
                    </button>

                    {/* Security Note */}
                    <div className="mt-4 flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <AlertCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-foreground/70">
                        Todos los pagos son seguros. Procesos encriptados con SSL 256-bit.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 30-Day Guarantee */}
                <div className="p-6 rounded-xl bg-secondary/10 border border-secondary/20 animate-fade-in-up">
                  <h4 className="font-black text-foreground mb-2 flex items-center gap-2">
                    <span>✓</span> Garantía de 30 días
                  </h4>
                  <p className="text-sm text-foreground/70">
                    Si no estás satisfecho, te devolvemos tu dinero sin preguntas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-background/50 border-t border-primary/20 py-12 px-4 mt-20">
        <div className="relative max-w-6xl mx-auto z-10">
          <div className="text-center text-sm text-foreground/50">
            <p>© 2024 AUREN - Acceso seguro a tus cursos digitales.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
