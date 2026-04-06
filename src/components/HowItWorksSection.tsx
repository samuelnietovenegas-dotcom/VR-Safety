const steps = [
  { number: "01", title: "Colocación del equipo VR", description: "El operador se coloca el visor de realidad virtual y los controles." },
  { number: "02", title: "Selección de máquina", description: "Se elige el tipo de máquina industrial a simular: torno, fresadora, taladro, etc." },
  { number: "03", title: "Práctica inmersiva", description: "El trabajador opera la máquina virtual en situaciones realistas de taller." },
  { number: "04", title: "Evaluación y retroalimentación", description: "Se genera un reporte con el desempeño y áreas de mejora." },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            ¿Cómo Funciona?
          </h2>
          <p className="text-muted-foreground text-lg">
            Un proceso sencillo para una capacitación efectiva.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-0">
          {steps.map((step, index) => (
            <div key={index} className="relative flex gap-6 pb-12 last:pb-0">
              {/* Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-6 top-14 w-0.5 h-[calc(100%-3.5rem)] bg-border" />
              )}
              {/* Number */}
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                {step.number}
              </div>
              {/* Content */}
              <div className="pt-1">
                <h3 className="text-xl font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
