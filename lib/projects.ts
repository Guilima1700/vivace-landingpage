type Project = {
  id: string;
  name: string;
  description: string;
  images: { src: string; alt: string; label: string }[];
};

export const projects: Project[] = [
  {
    id: "anel-enfermagem",
    name: "Anel de formatura em Enfermagem",
    description: "Anel em ouro 18k com emblema de Enfermagem, pedra central verde e contorno de pedras claras. O registro da Vivace indica envio para Aracaju, em Sergipe.",
    images: [
      { src: "/images/projetos/anel-enfermagem.webp", alt: "Anel de Enfermagem com pedra oval verde, visto em ângulo", label: "Peça finalizada" },
      { src: "/images/projetos/anel-enfermagem-detalhe.webp", alt: "Vista frontal do anel de Enfermagem, com detalhes nos dois lados do aro", label: "Detalhe frontal" },
    ],
  },
  {
    id: "alianca-gravada",
    name: "Aliança com gravações",
    description: "Aliança em ouro 18k com faixas gravadas em desenhos diferentes. O projeto e a peça finalizada mostram os detalhes do aro.",
    images: [
      { src: "/images/projetos/alianca-gravada.webp", alt: "Aliança finalizada com duas faixas de gravações sobre apoio claro", label: "Peça finalizada" },
      { src: "/images/projetos/alianca-gravada-projeto.webp", alt: "Render da aliança em dois ângulos, com faixas gravadas no aro", label: "Projeto" },
    ],
  },
  {
    id: "anel-verde",
    name: "Anel com pedra verde",
    description: "Projeto em ouro 18k com pedra central redonda, contorno de pedras claras e detalhes no aro.",
    images: [
      { src: "/images/projetos/anel-verde.webp", alt: "Anel finalizado com pedra redonda verde e aro dourado", label: "Peça finalizada" },
      { src: "/images/projetos/anel-verde-projeto.webp", alt: "Projeto tridimensional do anel com pedra verde, em três vistas", label: "Projeto 3D" },
    ],
  },
  {
    id: "anel-rosa",
    name: "Anel de formatura com pedra rosa",
    description: "Anel de formatura em ouro 18k com uma pedra central rosada e duas pedras claras nas laterais. A Vivace registrou o projeto 3D e o resultado antes do envio.",
    images: [
      { src: "/images/projetos/anel-rosa.webp", alt: "Anel finalizado com pedra central rosa e duas pedras claras", label: "Peça finalizada" },
      { src: "/images/projetos/anel-rosa-projeto.webp", alt: "Projeto 3D do anel com pedra rosa e pedras laterais claras", label: "Projeto 3D" },
    ],
  },
];
