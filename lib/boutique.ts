export const occasions = [
  { id: "aniversario", label: "Aniversário", line: "Um presente que combina com quem vai recebê-lo.", reference: "prata" },
  { id: "casamento", label: "Casamento", line: "Um detalhe para acompanhar a celebração ou presentear alguém especial.", reference: "pulseiras" },
  { id: "celebracao", label: "Datas especiais", line: "Uma peça para celebrar a data e continuar usando depois dela.", reference: "pulseiras" },
  { id: "romance", label: "Presente romântico", line: "Escolha pelo estilo da pessoa e pelo significado que o presente carrega.", reference: "prata" },
  { id: "conquista", label: "Conquista", line: "Uma peça escolhida para lembrar a conquista, da formatura a um novo começo.", reference: "formatura" },
] as const;

export type OccasionId = (typeof occasions)[number]["id"];
type Style = "delicado" | "classico" | "marcante";
type Piece = "anel" | "pulseira" | "aberto";

export const boutiqueLines = [
  {
    id: "formatura", name: "Anéis de formatura", material: "Ouro 18k",
    description: "O anel de formatura em ouro 18k é uma das peças apresentadas pela Vivace. Converse com a equipe sobre os modelos para o seu curso e os detalhes de cada peça.",
    image: "/images/editorial-formatura.webp", alt: "Referência editorial de anel dourado com pedra verde sobre fundo escuro",
    styles: ["marcante", "classico"], kind: "anel",
  },
  {
    id: "pulseiras", name: "Pulseiras clássicas", material: "Ouro 18k",
    description: "A Vivace apresenta pulseiras clássicas em ouro 18k. Na consulta, você pode perguntar por modelos mais delicados, composições em camadas ou uma pulseira de maior presença.",
    image: "/images/editorial-pulseiras.webp", alt: "Referência editorial de pulseiras douradas sobre seda clara",
    styles: ["classico", "delicado"], kind: "pulseira",
  },
  {
    id: "prata", name: "Joias em prata", material: "Prata",
    description: "A prata faz parte da seleção informada pela Vivace. Peça à equipe opções no estilo e no tamanho que você procura.",
    image: "/images/editorial-prata.webp", alt: "Referência editorial de peças prateadas sobre pedra escura",
    styles: ["delicado"], kind: undefined,
  },
] as const;

export type BoutiqueLine = (typeof boutiqueLines)[number];

export type Profile = { style?: Style; occasion?: OccasionId; piece?: Piece };

export function recommendLine({ style, occasion, piece }: Profile) {
  const preferred = occasions.find(({ id }) => id === occasion)?.reference;
  const candidates = piece && piece !== "aberto" ? boutiqueLines.filter((line) => line.kind === piece) : [...boutiqueLines];
  const score = (line: BoutiqueLine) => Number(line.id === preferred) * 3
    + Number(style && (line.styles as readonly Style[]).includes(style) ? 2 : 0);
  return candidates.sort((a, b) => score(b) - score(a))[0] ?? boutiqueLines[0];
}
