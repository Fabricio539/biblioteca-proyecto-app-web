import { useState } from "react";
import { BookMarked, ArrowRight } from "lucide-react";

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de login - en producción validarías las credenciales
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Left Panel - Black with accent */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary text-primary-foreground p-16 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <BookMarked size={32} className="text-[#C4472A]" />
            <span className="font-['Roboto_Slab'] text-2xl font-bold tracking-tight">
              Biblioteca
            </span>
          </div>
          <p className="font-mono text-xs text-white/40 uppercase tracking-widest">
            Sistema de Gestión
          </p>
        </div>

        <div className="space-y-6 max-w-md">
          <div className="border-l-2 border-[#C4472A] pl-4">
            <h2 className="font-['Roboto_Slab'] text-xl font-semibold mb-2">
              Gestión integral de biblioteca
            </h2>
            <p className="text-sm text-white/60 font-['DM_Sans'] leading-relaxed">
              Administra catálogo, miembros, préstamos y genera estadísticas en tiempo real.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Catálogo", value: "850+" },
              { label: "Miembros", value: "342" },
              { label: "Préstamos", value: "128" },
              { label: "Disponibles", value: "722" },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-1">
                  {stat.label}
                </p>
                <p className="font-['Roboto_Slab'] text-2xl font-bold text-primary-foreground">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-white/20">
          <div className="w-12 h-px bg-white/20" />
          <span className="font-mono text-[9px] uppercase tracking-widest">v2.4.1 · Mayo 2026</span>
        </div>
      </div>

      {/* Right Panel - Cream with login form */}
      <div className="flex-1 bg-background flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <BookMarked size={24} className="text-[#C4472A]" />
            <span className="font-['Roboto_Slab'] text-lg font-bold tracking-tight text-foreground">
              Biblioteca
            </span>
          </div>

          {/* Form card */}
          <div className="bg-card border border-border p-8">
            <div className="mb-8">
              <h1 className="font-['Roboto_Slab'] text-2xl font-bold text-foreground mb-2">
                Iniciar sesión
              </h1>
              <p className="text-sm text-muted-foreground font-['DM_Sans']">
                Accede al sistema de gestión de biblioteca
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@biblioteca.com"
                  className="w-full bg-input-background border border-border text-foreground px-4 py-3 text-sm font-['DM_Sans'] placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  required
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-input-background border border-border text-foreground px-4 py-3 text-sm font-['DM_Sans'] placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground px-6 py-3 font-mono text-xs uppercase tracking-wider hover:bg-secondary hover:text-secondary-foreground transition-colors flex items-center justify-center gap-2 group"
              >
                <span>Ingresar al sistema</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground font-['DM_Sans'] text-center">
                ¿Olvidaste tu contraseña?{" "}
                <button className="text-accent hover:text-accent/80 font-medium transition-colors">
                  Recuperar acceso
                </button>
              </p>
            </div>
          </div>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 bg-muted/30 border border-border">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              Credenciales de demostración
            </p>
            <p className="text-xs text-muted-foreground font-['DM_Sans']">
              Ingresa cualquier correo y contraseña para acceder al sistema
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
