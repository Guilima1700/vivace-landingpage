export const categories = ["Anéis", "Brincos", "Colares", "Pulseiras", "Alianças"] as const;
export type Category = (typeof categories)[number];

export type Photo = { src: string; alt: string };

export type Collection = {
  slug: string;
  name: string;
  line: string;
  description: string;
  image: Photo;
  editorial?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  collection: string;
  excerpt: string;
  description: string;
  details: { label: string; value: string }[];
  gallery: Photo[];
  editorial?: boolean;
  price?: { amount: number; currency: "BRL" };
};

const photo = (name: string, alt: string): Photo => ({ src: `/images/${name}.webp`, alt });

export const collections: Collection[] = [
  {
    slug: "essencia",
    name: "Essência",
    line: "A beleza das formas orgânicas.",
    description: "Superfícies suaves e curvas livres em peças de presença discreta. Uma leitura do brilho para os gestos de todos os dias.",
    image: photo("colecao-essencia", "Anel dourado escultural apoiado sobre pedra clara"),
    editorial: true,
  },
  {
    slug: "luz-serena",
    name: "Luz Serena",
    line: "A delicadeza de cada reflexo.",
    description: "Um estudo de luz em linhas delicadas. O movimento de um brinco e o toque de um pingente junto à pele dão ritmo à coleção.",
    image: photo("colecao-luz", "Pingente dourado em forma de gota junto ao colo"),
    editorial: true,
  },
  {
    slug: "vinculos",
    name: "Vínculos",
    line: "Para o que merece permanecer.",
    description: "Siluetas circulares e proporções clássicas para celebrar encontros, compromissos e as histórias que duas pessoas decidem guardar.",
    image: photo("colecao-vinculos", "Duas alianças douradas sobre tecido acetinado"),
    editorial: true,
  },
];

type EditorialProduct = Omit<Product, "gallery" | "editorial" | "details"> & { alt: string; form: string };

function editorialProduct({ alt, form, ...product }: EditorialProduct): Product {
  return {
    ...product,
    editorial: true,
    details: [
      { label: "Forma", value: form },
      { label: "Acabamento visual", value: "Dourado polido" },
      { label: "Material, medidas e disponibilidade", value: "Consulte a Vivace" },
    ],
    gallery: [
      photo(product.slug, alt),
      photo(`${product.slug}-detalhe`, `Detalhe ampliado de ${alt.charAt(0).toLowerCase() + alt.slice(1)}`),
    ],
  };
}

export const products: Product[] = [
  editorialProduct({
    slug: "anel-essencia",
    name: "Anel Essência",
    category: "Anéis",
    collection: "essencia",
    excerpt: "Curvas suaves em uma forma escultural.",
    description: "Uma superfície ampla, levemente assimétrica, encontra um aro de linhas suaves. A silhueta convida a perceber como a luz muda a cada movimento da mão.",
    alt: "Anel dourado de topo abaulado sobre pedra clara",
    form: "Aro com topo abaulado",
  }),
  editorialProduct({
    slug: "brincos-gota",
    name: "Brincos Gota",
    category: "Brincos",
    collection: "luz-serena",
    excerpt: "Duas gotas que acompanham o movimento.",
    description: "Uma gota alongada que ganha volume na base. O contorno polido acompanha a curva do rosto e cria um ponto de luz junto à pele.",
    alt: "Par de brincos dourados com formato escultural de gota",
    form: "Par em gota alongada",
  }),
  editorialProduct({
    slug: "colar-luz",
    name: "Colar Luz",
    category: "Colares",
    collection: "luz-serena",
    excerpt: "Um ponto de luz junto ao colo.",
    description: "Uma corrente fina conduz o olhar até o pingente vertical. Seu contorno delicado funciona sozinho e também em composição com outras correntes.",
    alt: "Colar dourado de corrente fina com pingente em gota",
    form: "Corrente fina com pingente vertical",
  }),
  editorialProduct({
    slug: "pulseira-onda",
    name: "Pulseira Onda",
    category: "Pulseiras",
    collection: "essencia",
    excerpt: "Uma linha contínua em movimento.",
    description: "Um bracelete de perfil oval com uma ondulação discreta. O brilho percorre a superfície lisa, dando profundidade à forma simples.",
    alt: "Bracelete oval dourado com perfil ondulado",
    form: "Bracelete rígido de perfil oval",
  }),
  editorialProduct({
    slug: "aliancas-vinculo",
    name: "Alianças Vínculo",
    category: "Alianças",
    collection: "vinculos",
    excerpt: "Duas proporções, a mesma promessa.",
    description: "Duas alianças de larguras diferentes com o mesmo perfil arredondado. Um par de linhas contínuas para marcar um compromisso à sua maneira.",
    alt: "Duas alianças polidas, uma fina e uma larga",
    form: "Par de aros arredondados",
  }),
  editorialProduct({
    slug: "brincos-entrelaco",
    name: "Brincos Entrelaço",
    category: "Brincos",
    collection: "essencia",
    excerpt: "Argolas com um giro de luz.",
    description: "Um leve giro no perfil transforma a leitura da argola. As duas faces curvas refletem a luz em direções diferentes.",
    alt: "Duas argolas douradas com perfil torcido",
    form: "Par de argolas de perfil torcido",
  }),
];

export const storyPhoto = photo("story", "Mulher junto à janela usando anel dourado e camisa de linho");

export const getCollection = (slug: string) => collections.find((item) => item.slug === slug);
export const getProduct = (slug: string) => products.find((item) => item.slug === slug);
export const productsIn = (slug: string) => products.filter((item) => item.collection === slug);

export function relatedProducts(product: Product) {
  const others = products.filter((item) => item.slug !== product.slug);
  const related = others.filter((item) => item.collection === product.collection || item.category === product.category);
  return [...related, ...others.filter((item) => !related.includes(item))].slice(0, 3);
}
