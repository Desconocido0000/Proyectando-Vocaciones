// src/components/editionsData.js

export const editions = [
  {
    id: 1,
    version: "1.0",
    year: "2024",
    title: "El Inicio",
    description:
      "La primera edición de Proyectando Vocaciones marcó el comienzo. Fue un evento íntimo donde sentamos las bases de nuestra metodología.",
    features: ["Primera feria vocacional", "Lanzamiento oficial"],
    isCurrent: false,
    // Estas son fotos de ejemplo, luego pones las tuyas
    images: [
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600",
    ],
  },
  {
    id: 2,
    version: "2.0",
    year: "2025",
    title: "Crecimiento",
    description:
      "Expandimos nuestro alcance. Los pasillos se llenaron de estudiantes curiosos y profesionales apasionados compartiendo su experiencia.",
    features: ["Charlas con expertos", "25 carreras", "500+ asistentes"],
    isCurrent: false,
    images: [
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600",
    ],
  },
  {
    id: 3,
    version: "3.0",
    year: "2026",
    title: "Consolidación",
    description:
      "Nuestra edición más ambiciosa. Recorrido completo por la UNT e integración tecnológica para mejorar la experiencia vocacional.",
    features: ["Recorrido UNT", "35 carreras", "Workshops en vivo"],
    isCurrent: true,
    images: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600",
    ],
  },
];