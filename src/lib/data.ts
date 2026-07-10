export interface ProductVariation {
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  image: string;
  category: "rolls" | "combos" | "promos";
  variations?: ProductVariation[];
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "california",
    name: "Калифорния Ролл",
    description: "Классический ролл с огурцом, спелым авокадо и японским майонезом, обваленный в икре летучей рыбы (тобико).",
    basePrice: 45000,
    image: "/kimiko-assets/california.jpg",
    category: "rolls",
    variations: [
      { name: "С крабом", price: 45000 },
      { name: "С лососем", price: 55000 },
      { name: "С угрём", price: 60000 },
    ],
  },
  {
    id: "philadelphia",
    name: "Филадельфия Классик",
    description: "Нежнейший сливочный сыр, свежий слабосоленый лосось, спелый авокадо и хрустящий огурец в листе нори.",
    basePrice: 55000,
    image: "/kimiko-assets/philadelphia.jpg",
    category: "rolls",
    badge: "Хит",
  },
  {
    id: "dragon",
    name: "Дракон Ролл",
    description: "Жареная тигровая креветка, сливочный сыр, огурец, покрытый сверху тонкими ломтиками копченого угря, авокадо и унаги соусом.",
    basePrice: 65000,
    image: "/kimiko-assets/dragon.jpg",
    category: "rolls",
  },
  {
    id: "tempura",
    name: "Горячий Темпура Ролл",
    description: "Хрустящий запечённый в сухарях панко ролл с лососем, сливочным сыром, огурцом, политый оригинальным унаги соусом.",
    basePrice: 48000,
    image: "/kimiko-assets/tempura.jpg",
    category: "rolls",
    badge: "Горячий",
  },
  {
    id: "combo-kimiko",
    name: "Комбо Кимико",
    description: "Сет из трех популярных роллов: Филадельфия Классик, Калифорния с крабом и Горячий Темпура. Для компании из 2-3 человек.",
    basePrice: 135000,
    image: "/kimiko-assets/combo.jpg",
    category: "combos",
    badge: "-10%",
  },
  {
    id: "combo-sakura",
    name: "Комбо Сакура Пати",
    description: "Огромный сет для большой компании: Филадельфия Классик, Калифорния с крабом, Дракон ролл и Горячий Темпура. 32 кусочка блаженства.",
    basePrice: 195000,
    image: "/kimiko-assets/combo.jpg",
    category: "combos",
    badge: "Сет года",
  },
];
