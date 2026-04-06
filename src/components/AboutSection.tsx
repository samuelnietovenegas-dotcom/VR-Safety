import { Target, TrendingDown, Users } from "lucide-react";

const stats = [
  { icon: TrendingDown, value: "70%", label: "Reducción de accidentes estimada" },
  { icon: Users, value: "100%", label: "Entorno seguro de práctica" },
  { icon: Target, value: "0", label: "Riesgos reales durante la capacitación" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            ¿Qué es <span className="text-secondary">VR Safety</span>?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            VR Safety es un simulador de realidad virtual diseñado para ofrecer capacitación práctica 
            a operadores de máquinas industriales como tornos, fresadoras, taladros y rectificadoras. 
            Permite a los trabajadores aprender y practicar en un entorno completamente seguro, 
            eliminando la exposición a riesgos reales durante el proceso de formación.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-card border border-border p-8 text-center transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-accent-foreground">
                <stat.icon className="w-7 h-7" />
              </div>
              <p className="text-4xl font-bold text-foreground mb-2">{stat.value}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
