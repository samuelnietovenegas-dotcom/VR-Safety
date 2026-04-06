import heroImage from "@/assets/hero-vr-safety.jpg";
import { HardHat, ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
      <div className="absolute inset-0 bg-primary/40" />
      
      <div className="container relative z-10 mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-secondary">
            <HardHat className="w-4 h-4" />
            <span className="text-sm font-medium">Proyecto Universitario</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-primary-foreground leading-tight">
            VR <span className="text-secondary">Safety</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-lg leading-relaxed">
            Simulador de realidad virtual para capacitación práctica en máquinas industriales como tornos, fresadoras y taladros. 
            Reducimos accidentes laborales sin exponer a los trabajadores a riesgos reales.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#about" className="inline-flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 font-semibold text-accent-foreground transition-all hover:brightness-110 hover:scale-105">
              Conocer más
            </a>
            <a href="#features" className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10">
              Características
            </a>
          </div>
        </div>

        <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ boxShadow: "var(--glow-orange)" }}>
            <img src={heroImage} alt="Trabajador usando VR Safety para entrenamiento con maquinaria pesada" width={1280} height={720} className="w-full h-auto" />
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 animate-float">
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
};

export default HeroSection;
