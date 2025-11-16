import { Radar, Zap, Bell, User } from "lucide-react";
import { useState, useEffect } from "react";

// ------------------------------
// Hook: manejo del scroll
// ------------------------------
export function useScrollEffect() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrollY;
}

// ------------------------------
// Lista de características
// ------------------------------
export const features = [
  {
    icon: <User className="w-8 h-8" />,
    title: "Crea tu Perfil",
    description:
      "Define tus habilidades, experiencia y lo que buscas en tu próximo reto profesional",
  },
  {
    icon: <Radar className="w-8 h-8" />,
    title: "Radar Inteligente",
    description:
      "Nuestro algoritmo analiza oportunidades compatibles con tu perfil en tiempo real",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Match Perfecto",
    description:
      "Conectamos tu talento con empresas que realmente valoran lo que ofreces",
  },
  {
    icon: <Bell className="w-8 h-8" />,
    title: "Notificaciones",
    description:
      "Recibe alertas instantáneas cuando hay una oportunidad que se ajusta a ti",
  },
];

// ------------------------------
// Lista de testimonios
// ------------------------------
export const testimonials = [
  {
    name: "María González",
    role: "Desarrolladora Full Stack",
    content:
      "En 2 semanas encontré 3 ofertas perfectas para mi perfil. El match fue increíble.",
    rating: 5,
  },
  {
    name: "Carlos Ruiz",
    role: "Product Manager",
    content:
      "La mejor plataforma para talento tech. Las notificaciones son precisas y relevantes.",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    role: "UX Designer",
    content:
      "Finalmente una plataforma que entiende lo que busco. El radar funciona de maravilla.",
    rating: 5,
  },
];