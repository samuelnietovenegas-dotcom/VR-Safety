import { HardHat, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#about", label: "Acerca de" },
  { href: "#features", label: "Características" },
  { href: "#how-it-works", label: "¿Cómo funciona?" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-md border-b border-primary-foreground/10">
      <div className="container mx-auto px-6 flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <HardHat className="w-6 h-6 text-secondary" />
          <span className="text-lg font-bold text-primary-foreground">
            VR <span className="text-secondary">Safety</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-primary-foreground">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-primary border-t border-primary-foreground/10 px-6 py-4 space-y-3">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
