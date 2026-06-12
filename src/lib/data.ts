/**
 * Shared product / pricing / service / realisation / testimonial data.
 * Centralized so every page renders from the same source of truth.
 */
import chair from "@/assets/product-chair.jpg";
import desk from "@/assets/product-desk.jpg";
import armoire from "@/assets/product-armoire.jpg";
import bed from "@/assets/product-bed.jpg";
import door from "@/assets/product-door.jpg";
import kitchen from "@/assets/product-kitchen.jpg";
import rMaison from "@/assets/realisation-maison.jpg";
import rHotel from "@/assets/realisation-hotel.jpg";
import rBureau from "@/assets/realisation-bureau.jpg";
import rResto from "@/assets/realisation-restaurant.jpg";
import rSalon from "@/assets/realisation-salon.jpg";
import rPergola from "@/assets/realisation-pergola.jpg";

export type Essence = "Iroko" | "Sapelli" | "Movingui" | "Ayous" | "Fraké" | "Bubinga";

export const ESSENCES: Essence[] = [
  "Iroko",
  "Sapelli",
  "Movingui",
  "Ayous",
  "Fraké",
  "Bubinga",
];

export type ProductCategory = "Mobilier" | "Menuiserie" | "Cuisine" | "Couchage";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  essence: Essence;
  priceLabel: string;
  description: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "chaise-iroko",
    name: "Chaise Sahel",
    category: "Mobilier",
    essence: "Iroko",
    priceLabel: "50 000 – 90 000 FCFA",
    description:
      "Chaise contemporaine en Iroko massif, assise sculptée à la main pour un confort enveloppant.",
    image: chair,
  },
  {
    id: "bureau-sapelli",
    name: "Bureau Directeur Sapelli",
    category: "Mobilier",
    essence: "Sapelli",
    priceLabel: "180 000 – 400 000 FCFA",
    description:
      "Plateau monobloc en Sapelli, piétement en chevron. Une pièce de caractère pour vos espaces de direction.",
    image: desk,
  },
  {
    id: "armoire-movingui",
    name: "Armoire Bena",
    category: "Mobilier",
    essence: "Movingui",
    priceLabel: "250 000 – 700 000 FCFA",
    description:
      "Lignes pures et finition huilée. Le veinage doré du Movingui sublime votre chambre.",
    image: armoire,
  },
  {
    id: "lit-bubinga",
    name: "Lit Royal Bubinga",
    category: "Couchage",
    essence: "Bubinga",
    priceLabel: "300 000 – 900 000 FCFA",
    description:
      "Tête de lit massive en Bubinga, structure renforcée. L'élégance d'une essence d'exception.",
    image: bed,
  },
  {
    id: "porte-iroko",
    name: "Porte d'entrée Iroko",
    category: "Menuiserie",
    essence: "Iroko",
    priceLabel: "150 000 – 500 000 FCFA",
    description:
      "Porte massive en Iroko, résistante aux intempéries et aux insectes. Sculptures sur demande.",
    image: door,
  },
  {
    id: "cuisine-sapelli",
    name: "Cuisine équipée Sapelli",
    category: "Cuisine",
    essence: "Sapelli",
    priceLabel: "Sur devis",
    description:
      "Caissons et façades sur mesure en Sapelli. Quincaillerie haut de gamme et plan de travail intégré.",
    image: kitchen,
  },
];

export const PRICING = [
  { product: "Chaise simple", range: "50 000 – 90 000 FCFA" },
  { product: "Table à manger 6 places", range: "350 000 – 850 000 FCFA" },
  { product: "Bureau professionnel", range: "180 000 – 400 000 FCFA" },
  { product: "Armoire 3 portes", range: "250 000 – 700 000 FCFA" },
  { product: "Lit 160×200", range: "300 000 – 900 000 FCFA" },
  { product: "Porte massive", range: "150 000 – 500 000 FCFA" },
  { product: "Cuisine équipée (ml)", range: "180 000 – 350 000 FCFA / ml" },
  { product: "Pergola bois massif", range: "À partir de 1 500 000 FCFA" },
];

export type RealisationCategory =
  | "Maisons"
  | "Bureaux"
  | "Hôtels"
  | "Restaurants"
  | "Résidences"
  | "Extérieurs";

export interface Realisation {
  id: string;
  title: string;
  category: RealisationCategory;
  image: string;
  location: string;
}

export const REALISATIONS: Realisation[] = [
  { id: "r1", title: "Villa Mont Fébé", category: "Maisons", image: rMaison, location: "Yaoundé" },
  { id: "r2", title: "Lobby Hôtel Akwa Palace", category: "Hôtels", image: rHotel, location: "Douala" },
  { id: "r3", title: "Cabinet d'avocats Bastos", category: "Bureaux", image: rBureau, location: "Yaoundé" },
  { id: "r4", title: "Restaurant Le Baoulé", category: "Restaurants", image: rResto, location: "Douala" },
  { id: "r5", title: "Résidence privée Bonapriso", category: "Résidences", image: rSalon, location: "Douala" },
  { id: "r6", title: "Pergola Riviera Kribi", category: "Extérieurs", image: rPergola, location: "Kribi" },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aïcha Ngono",
    role: "Architecte d'intérieur, Yaoundé",
    quote:
      "Un travail d'orfèvre. Les essences sélectionnées par NEXTOM transforment chacun de mes projets en pièces uniques.",
  },
  {
    name: "Pierre Mbarga",
    role: "Directeur, Hôtel Riviera",
    quote:
      "Toute notre cuisine équipée et nos chambres ont été réalisées en Sapelli massif. Trois ans plus tard, c'est comme au premier jour.",
  },
  {
    name: "Sophie Lemoine",
    role: "Particulier, Douala",
    quote:
      "Du conseil à l'installation, une équipe d'une rigueur exceptionnelle. Notre maison en bois est notre fierté.",
  },
  {
    name: "Jean-Marc Atangana",
    role: "Promoteur immobilier",
    quote:
      "Le seul partenaire au Cameroun capable de livrer ce niveau de finition sur de grands volumes. Indispensable.",
  },
];
