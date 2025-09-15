import shop_image from "./p_img3.jpg";
import sub_banner_1 from "./sub-banner-1.webp";
import sub_banner_2 from "./sub-banner-2.webp";
import sub_banner_3 from "./sub-banner-3.webp";
import cat_1 from "./cat-1.webp";
import cat_2 from "./cat-2.webp";
import cat_3 from "./cat-3.webp";
import cat_4 from "./cat-4.webp";
import cat_5 from "./cat-5.webp";
import cms_banner_1 from "./cms-banner-1.webp";
import cms_banner_2 from "./cms-banner-2.webp";
import offer_banner_1 from "./offer-banner-1.webp";

import erina_solitaire from "./Erina_solitaire.webp";
import esra_floral from "./Esra_floral.webp";
import miss_curious from "./miss_curious.webp";
import traci_diamond from "./traci_diamond.jpg";

export const assets = {
  shop_image,
  sub_banner_1,
  sub_banner_2,
  sub_banner_3,
  cat_1,
  cat_2,
  cat_3,
  cat_4,
  cat_5,
  cms_banner_1,
  cms_banner_2,
  offer_banner_1,
};

export const products = [
  {
    id: 1,
    brand: "Rue & Verse",
    name: "Erina Solitaire Ring",
    description:
      "A stunning solitaire ring featuring a brilliant-cut diamond set in a sleek band, perfect for engagements or special occasions.",
    price: 499.99,
    image: [erina_solitaire, "product1_img2.jpg"],
    category: "Rings",
    onSale: true,
    salePrice: 449.99,
    rating: 4.8,
    featured: false,
    inStock: true,
  },
  {
    id: 2,
    brand: "Luna",
    name: "Luna Diamond Necklace",
    description:
      "An elegant necklace adorned with a round-cut diamond pendant, suspended from a delicate chain, ideal for adding a touch of sophistication to any outfit.",
    price: 299.99,
    image: [traci_diamond, "product2_img2.jpg"],
    category: "Necklaces",
    onSale: false,
    salePrice: null,
    rating: 4.5,
    featured: true,
    inStock: true,
  },
  {
    id: 3,
    brand: "Elvé",
    name: "Esra Floral Necklace",
    description:
      "A beautiful floral-inspired necklace featuring intricate designs and sparkling gemstones, perfect for adding a feminine touch to your look.",
    price: 199.99,
    image: [esra_floral, "product3_img2.jpg"],
    category: "Necklaces",
    onSale: true,
    salePrice: 179.99,
    rating: 4.7,
    featured: false,
    inStock: false,
  },
  {
    id: 4,
    brand: "Elvé",
    name: "Miss Curious Earrings",
    description:
      "Chic and versatile earrings that combine modern design with classic elegance, suitable for both everyday wear and special occasions.",
    price: 149.99,
    image: [miss_curious, "product4_img2.jpg"],
    category: "Earrings",
    onSale: false,
    salePrice: null,
    rating: 4.6,
    featured: true,
    inStock: true,
  },
  {
    id: 5,
    brand: "Ann's Jewelry",
    name: "Ava Hoop Earrings",
    description:
      "Classic hoop earrings with a contemporary twist, crafted from high-quality materials for a timeless accessory that complements any outfit.",
    price: 89.99,
    image: [traci_diamond, "product5_img2.jpg"],
    category: "Earrings",
    onSale: true,
    salePrice: 79.99,
    rating: 4.4,
    featured: true,
    inStock: false,
  },
  {
    id: 6,
    brand: "Ann's Jewelry",
    name: "Erina Solitaire Ring",
    description:
      "A stunning solitaire ring featuring a brilliant-cut diamond set in a sleek band, perfect for engagements or special occasions.",
    price: 499.99,
    image: [erina_solitaire, "product1_img2.jpg"],
    category: "Rings",
    onSale: true,
    salePrice: 449.99,
    rating: 4.8,
    featured: false,
    inStock: true,
  },
  {
    id: 7,
    brand: "Erina",
    name: "Erina Solitaire Ring",
    description:
      "A stunning solitaire ring featuring a brilliant-cut diamond set in a sleek band, perfect for engagements or special occasions.",
    price: 499.99,
    image: [erina_solitaire, "product1_img2.jpg"],
    category: "Rings",
    onSale: true,
    salePrice: 449.99,
    rating: 4.8,
    featured: true,
    inStock: true,
  },
];
