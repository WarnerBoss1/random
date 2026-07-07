export type Product = {
  id: string;
  slug: string;
  shopifyUrl: string;
  name: string;
  price: number;
  category: "chains" | "pendants" | "bracelets";
  images: string[];
  description?: string;
};

const IMG = "https://www.danoon.store/cdn/shop/files/";
const STORE = "https://www.danoon.store/products/";

export const products: Product[] = [
  // CHAINS
  {
    id: "tennis-3mm",
    slug: "gold-tennis-necklace-3mm",
    shopifyUrl: STORE + "gold-plated-925-sterling-silver-round-cz-tennis-necklace-3mm",
    name: "Gold Plated 925 Sterling Silver Round CZ Tennis Necklace 3mm",
    price: 183.24,
    category: "chains",
    images: [
      IMG + "Screenshot2026-02-05222045.png?v=1770359413&width=1600",
      IMG + "Gemini_Generated_Image_6xm4g76xm4g76xm4.png?v=1770361264&width=1600",
      IMG + "Screenshot_2026-02-05_222751.png?v=1770359558&width=1600",
      IMG + "Screenshot_2026-02-05_222810.png?v=1770359568&width=1600",
    ],
    description:
      "A luminous 3mm round CZ tennis line, gold-plated over solid 925 sterling silver — engineered to catch every angle of light.",
  },
  {
    id: "figaro-6mm",
    slug: "gold-figaro-cuban-6mm",
    shopifyUrl: STORE + "gold-plated-925-sterling-silver-figaro-cuban-chain-6mm",
    name: "Gold Plated 925 Sterling Silver Figaro Cuban Chain 6mm",
    price: 781.15,
    category: "chains",
    images: [
      IMG + "Screenshot2026-01-19222509.png?v=1768890475&width=1600",
      IMG + "Gemini_Generated_Image_6508ny6508ny6508.png?v=1768890557&width=1600",
      IMG + "Gemini_Generated_Image_vkamt1vkamt1vkam.png?v=1768890587&width=1600",
    ],
    description:
      "The Figaro rhythm — two short links, one long — reimagined in a bolder 6mm profile with a mirror-polished gold finish.",
  },
  {
    id: "franco-35mm",
    slug: "gold-franco-chain-3-5mm",
    shopifyUrl: STORE + "gold-plated-925-sterling-silver-franco-chain-3-5mm",
    name: "Gold Plated 925 Sterling Silver Franco Chain 3.5mm",
    price: 469.05,
    category: "chains",
    images: [
      IMG + "Screenshot2026-01-19215948.png?v=1768889158&width=1600",
      IMG + "Gemini_Generated_Image_s6ia0gs6ia0gs6ia.png?v=1768889207&width=1600",
      IMG + "Gemini_Generated_Image_6sy7526sy7526sy7.png?v=1768889246&width=1600",
    ],
    description:
      "A tightly woven Franco link with sharp four-sided geometry. Substantial in the hand, sculptural on the neck.",
  },
  {
    id: "curb-117mm",
    slug: "rhodium-cz-curb-11-7mm",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-cz-encrusted-curb-chain-11-7mm",
    name: "Rhodium Plated 925 Sterling Silver CZ Encrusted Curb Chain 11.7mm",
    price: 746.25,
    category: "chains",
    images: [
      IMG + "Gemini_Generated_Image_nbe6o0nbe6o0nbe6.png?v=1767080424&width=1600",
      IMG + "Gemini_Generated_Image_rf0d08rf0d08rf0d.png?v=1767080442&width=1600",
    ],
    description:
      "Statement-scale 11.7mm curb links, fully iced with hand-set CZ. Rhodium plating for an unflinching white shine.",
  },
  {
    id: "curb-89mm",
    slug: "rhodium-cz-curb-8-9mm",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-cz-encrusted-curb-chain-8-9mm",
    name: "Rhodium Plated 925 Sterling Silver CZ Encrusted Curb Chain 8.9mm",
    price: 437.64,
    category: "chains",
    images: [
      IMG + "Gemini_Generated_Image_75m5ct75m5ct75m5.png?v=1767079404&width=1600",
      IMG + "Gemini_Generated_Image_kke24zkke24zkke2.png?v=1767079536&width=1600",
    ],
  },
  {
    id: "rope-97mm",
    slug: "rhodium-cz-rope-9-7mm",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-cz-encrusted-rope-chains-9-7mm",
    name: "Rhodium Plated 925 Sterling Silver CZ Encrusted Rope Chains 9.7mm",
    price: 878.04,
    category: "chains",
    images: [
      IMG + "Gemini_Generated_Image_o1yuoco1yuoco1yu.png?v=1766821106&width=1600",
      IMG + "Gemini_Generated_Image_4n9nv64n9nv64n9n.png?v=1766821128&width=1600",
    ],
  },
  {
    id: "miami-cuban-13mm",
    slug: "rhodium-cz-miami-cuban-13mm",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-cz-encrusted-miami-cuban-link-13mm-chain",
    name: "Rhodium Plated 925 Sterling Silver CZ Encrusted Miami Cuban Link 13mm Chain",
    price: 539.49,
    category: "chains",
    images: [
      IMG + "Gemini_Generated_Image_60couq60couq60co.png?v=1766819959&width=1600",
      IMG + "Gemini_Generated_Image_7iidof7iidof7iid.png?v=1766820071&width=1600",
    ],
  },

  // PENDANTS
  {
    id: "money-bag",
    slug: "money-bag-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-money-bag-pendant-iced-out-jewelry-for-men",
    name: "Rhodium Plated 925 Sterling Silver Money Bag Pendant",
    price: 91.95,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_ptber3ptber3ptbe.png?v=1762924328&width=1600",
      IMG + "Gemini_Generated_Image_a3bug5a3bug5a3bu.png?v=1762924295&width=1600",
    ],
  },
  {
    id: "basketball",
    slug: "basketball-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-silver-basketball-pendant-with-black-orange-cz",
    name: "Rhodium Plated 925 Silver Basketball Pendant with Black & Orange CZ",
    price: 122.58,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_y33quoy33quoy33q_976352ba-afdd-4ede-8361-e4fcd5c4d561.png?v=1762746909&width=1600",
      IMG + "Gemini_Generated_Image_ja9pcaja9pcaja9p.png?v=1762746926&width=1600",
      IMG + "Gemini_Generated_Image_bjm0k2bjm0k2bjm0.png?v=1762746947&width=1600",
    ],
  },
  {
    id: "boxing-gloves",
    slug: "3d-boxing-gloves-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-silver-3d-boxing-gloves-pendant-with-clear-cz",
    name: "Rhodium Plated 925 Silver 3D Boxing Gloves Pendant with Clear CZ",
    price: 176.64,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_qqct8uqqct8uqqct.png?v=1762745193&width=1600",
      IMG + "Gemini_Generated_Image_bfhnuybfhnuybfhn.png?v=1762745212&width=1600",
      IMG + "Gemini_Generated_Image_xodibjxodibjxodi.png?v=1762745239&width=1600",
      IMG + "Gemini_Generated_Image_b9x7cgb9x7cgb9x7.png?v=1762745265&width=1600",
    ],
  },
  {
    id: "money-bag-shark",
    slug: "money-bag-shark-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-silver-money-bag-shark-pendant-with-clear-blue-cz",
    name: "Rhodium Plated 925 Silver Money Bag Shark Pendant with Clear Blue CZ",
    price: 302.91,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_3yvzer3yvzer3yvz.png?v=1762744221&width=1600",
      IMG + "Gemini_Generated_Image_mfxmahmfxmahmfxm.png?v=1762744301&width=1600",
      IMG + "Gemini_Generated_Image_w9gmuxw9gmuxw9gm.png?v=1762744301&width=1600",
    ],
  },
  {
    id: "smoking-ape",
    slug: "smoking-ape-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-silver-smoking-ape-pendant-with-red-black-amp-clear-cz",
    name: "Rhodium Plated 925 Silver Smoking Ape Pendant with Red, Black & Clear CZ",
    price: 310.02,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_xa3bxhxa3bxhxa3b.png?v=1762743505&width=1600",
      IMG + "Gemini_Generated_Image_px4vqapx4vqapx4v.png?v=1762743535&width=1600",
    ],
  },
  {
    id: "teddy-bear",
    slug: "teddy-bear-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-silver-teddy-bear-pendant-with-red-baguette-cz",
    name: "Rhodium Plated 925 Silver Teddy Bear Pendant with Red Baguette CZ",
    price: 185.19,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_edufabedufabeduf.png?v=1762742569&width=1600",
      IMG + "Gemini_Generated_Image_om5fqaom5fqaom5f.png?v=1762742691&width=1600",
      IMG + "Gemini_Generated_Image_2obqzz2obqzz2obq.png?v=1762742646&width=1600",
    ],
  },
  {
    id: "devil-emoji",
    slug: "devil-emoji-pendant",
    shopifyUrl: STORE + "rhodium-plated-925-silver-devil-emoji-pendant-cz",
    name: "Rhodium Plated 925 Sterling Silver Devil Emoji Pendant 33.1mm × 29.8mm",
    price: 305.64,
    category: "pendants",
    images: [
      IMG + "Gemini_Generated_Image_4bklki4bklki4bkl.png?v=1762741868&width=1600",
      IMG + "Gemini_Generated_Image_a97g4ga97g4ga97g.png?v=1762741956&width=1600",
    ],
  },

  // BRACELETS
  {
    id: "miami-cuban-bracelet-115mm",
    slug: "miami-cuban-bracelet-11-5mm",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-cz-encrusted-miami-cuban-link-bracelet-11-5mm",
    name: "Rhodium Plated 925 Sterling Silver CZ Miami Cuban Link Bracelet 11.5mm",
    price: 428.19,
    category: "bracelets",
    images: [
      IMG + "Gemini_Generated_Image_k8y52qk8y52qk8y5.png?v=1766469872&width=1600",
      IMG + "Gemini_Generated_Image_gbhxdqgbhxdqgbhx.png?v=1766469901&width=1600",
    ],
  },
  {
    id: "barbed-wire-bracelet",
    slug: "barbed-wire-bracelet-13mm",
    shopifyUrl: STORE + "rhodium-plated-925-sterling-silver-cz-encrusted-spike-barbed-wire-13mm-bracelet",
    name: "Rhodium Plated 925 Sterling Silver CZ Spike Barbed Wire 13mm Bracelet",
    price: 385.53,
    category: "bracelets",
    images: [
      IMG + "Screenshot2025-12-19233537.png?v=1766216741&width=1600",
    ],
  },
  {
    id: "cuban-bracelet-12mm",
    slug: "cuban-bracelet-12mm",
    shopifyUrl: STORE + "rhodium-plated-925-silver-cuban-link-cz-bracelet-12mm",
    name: "Rhodium Plated 925 Silver Cuban Link CZ Bracelet 12mm",
    price: 447.87,
    category: "bracelets",
    images: [
      IMG + "Gemini_Generated_Image_8pq3fd8pq3fd8pq3.png?v=1762412838&width=1600",
      IMG + "Gemini_Generated_Image_q4afppq4afppq4af.png?v=1762412688&width=1600",
    ],
  },
  {
    id: "square-link-bracelet",
    slug: "square-link-bracelet-8-8mm",
    shopifyUrl: STORE + "rhodium-plated-925-silver-cz-square-link-bracelet-8-8mm",
    name: "Rhodium Plated 925 Silver CZ Square Link Bracelet 8.8mm",
    price: 388.83,
    category: "bracelets",
    images: [
      IMG + "Gemini_Generated_Image_1qtybw1qtybw1qty.png?v=1762411625&width=1600",
      IMG + "Gemini_Generated_Image_16hkmq16hkmq16hk_1.png?v=1762411653&width=1600",
    ],
  },
];

export const heroImage =
  IMG + "Gemini_Generated_Image_fryjoufryjoufryj.png?v=1761710766&width=2400";
export const storyImage =
  IMG + "Gemini_Generated_Image_husshwhusshwhuss.png?v=1762021690&width=2400";
export const editorialImage =
  IMG + "Gemini_Generated_Image_1iz2401iz2401iz2.png?v=1762072981&width=1600";

export const byCategory = (c: Product["category"]) =>
  products.filter((p) => p.category === c);

export const findBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);