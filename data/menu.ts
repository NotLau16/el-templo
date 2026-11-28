export type Size = "Clásico" | "Mini";
export type Group = "desmechada" | "gourmet" | "clasico" | "extra";

export interface Sandwich {
  id: string;
  name: string;
  ingredients: string;
  classic: number;
  mini?: number;
  tag?: string;
  image?: string;
  group: Group;
}

export const MENU: Sandwich[] = [
  { id: "revelacion", name: "Revelación", classic: 13800, mini: 7300, tag: "Más pedido", image: "/images/sandwiches/revelacion.jpg", group: "desmechada", ingredients: "Lactonesa, lechuga, tomate, carne desmechada, pepinos encurtidos." },
  { id: "mesias", name: "Mesías", classic: 14300, mini: 7500, image: "/images/sandwiches/mesias.jpg", group: "desmechada", ingredients: "Lactonesa, repollo y zanahoria rallada, carne desmechada, mermelada de cebolla, salsa criolla." },
  { id: "pecado", name: "Pecado", classic: 15000, mini: 7800, tag: "Bestseller", image: "/images/sandwiches/pecado.jpg", group: "desmechada", ingredients: "Lactonesa, rúcula, carne desmechada, pimientos asados al oliva, cebolla morada encurtida." },
  { id: "perversion", name: "Perversión", classic: 13000, mini: 6500, image: "/images/sandwiches/perversion.jpg", group: "clasico", ingredients: "Lactonesa, lechuga, tomate, queso tybo, ternera." },
  { id: "sagrado", name: "Sagrado", classic: 12000, image: "/images/sandwiches/sagrado.jpg", group: "clasico", ingredients: "Manteca, queso fynbo, salame." },
  { id: "supremo", name: "Supremo", classic: 12000, mini: 7000, image: "/images/sandwiches/supremo.jpg", group: "clasico", ingredients: "Lactonesa, lechuga, tomate, queso tybo, jamón cocido natural." },
  { id: "tentacion", name: "Tentación", classic: 13500, mini: 7000, tag: "Gourmet", image: "/images/sandwiches/tentacion.jpg", group: "gourmet", ingredients: "Lactonesa de berenjena, rúcula, tomate, jamón crudo, aceitunas negras, queso parmesano rallado." },
  { id: "profeta", name: "Profeta", classic: 12500, mini: 7000, tag: "Especial de autor", image: "/images/sandwiches/profeta.jpg", group: "gourmet", ingredients: "Pesto clásico de albahaca fresca y castañas de cajú, queso crema, mortadela con pistacho." },
  { id: "adiccion", name: "Adicción", classic: 12500, mini: 6500, image: "/images/sandwiches/adiccion.jpg", group: "clasico", ingredients: "Pasta de queso azul, rúcula, bondiola, queso tybo, peras asadas." },
  { id: "lujuria", name: "Lujuria", classic: 15000, tag: "Bien cargado", image: "/images/sandwiches/lujuria.jpg", group: "clasico", ingredients: "Lactonesa de mostaza, lechuga, tomate, milanesa de carne, huevo." },
  { id: "eden", name: "Edén", classic: 12500, mini: 7000, image: "/images/sandwiches/eden.jpg", group: "clasico", ingredients: "Salsa césar, lechuga, tomate, pollo desmechado, palta." },
  { id: "ensalada", name: "Ensalada Suprema", classic: 8000, tag: "Opción fresca del día", image: "/images/sandwiches/ensalada.jpg", group: "extra", ingredients: "La opción fresca del día. Consultá los ingredientes por WhatsApp." },
];
