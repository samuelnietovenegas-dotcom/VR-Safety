import { HardHat } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <HardHat className="w-6 h-6 text-secondary" />
          <span className="text-xl font-bold text-primary-foreground">
            VR <span className="text-secondary">Safety</span>
          </span>
        </div>
        <p className="text-primary-foreground/60 text-sm">
          Proyecto Universitario — Simulador de Realidad Virtual para Máquinas Industriales
        </p>
        <p className="text-primary-foreground/40 text-xs mt-4">
          © {new Date().getFullYear()} VR Safety. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
