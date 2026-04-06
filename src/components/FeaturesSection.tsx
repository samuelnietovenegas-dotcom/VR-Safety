import { Glasses, HardHat, BarChart3, ShieldCheck, Repeat, BookOpen } from "lucide-react";

const features = [
  {
    icon: Glasses,
    title: "Inmersión Total en VR",
    description: "Experiencia realista con escenarios 3D que replican entornos industriales reales.",
  },
  {
    icon: HardHat,
    title: "Máquinas Industriales Virtuales",
    description: "Simulación de tornos, fresadoras, taladros y rectificadoras con controles realistas.",
  },
  {
    icon: ShieldCheck,
    title: "Cero Riesgos",
    description: "Los trabajadores practican sin exponerse a peligros, errores sin consecuencias reales.",
  },
  {
    icon: BarChart3,
    title: "Seguimiento de Progreso",
    description: "Métricas de rendimiento para evaluar el avance de cada operador en formación.",
  },
  {
    icon: Repeat,
    title: "Escenarios Repetibles",
    description: "Practica las veces que necesites hasta dominar cada procedimiento de seguridad.",
  },
  {
    icon: BookOpen,
    title: "Basado en Normativas",
    description: "Contenido alineado con estándares de seguridad industrial y buenas prácticas.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Características Principales
          </h2>
          <p className="text-muted-foreground text-lg">
            Tecnología al servicio de la seguridad laboral.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-card border border-border p-8 transition-all hover:shadow-lg hover:border-secondary/40"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-secondary">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
