import type { Product } from "@/types"

/**
 * Real branded products for the Court Supply academic storefront.
 * Specifications are based on manufacturer product pages (see PRODUCT_SOURCES.md).
 * PHP prices are illustrative; no actual orders or payments are accepted.
 * Product photos are not included in this catalog update.
 */
export const products: Product[] = [
  {
    "id": "paddle-01",
    "name": "Franklin C45° Hayden Patriquin 16mm — Laguna",
    "description": "An elongated carbon-fiber paddle from Hayden Patriquin’s signature collection, designed for reach, spin and controlled attacking play.",
    "price": 14990,
    "category": "Paddles",
    "image": "/images/products/paddle-01.jpg",
    "specifications": {
      "Brand": "Franklin",
      "Core thickness": "16 mm",
      "Shape": "Elongated",
      "Weight": "7.6–8.0 oz",
      "Handle length": "5.6 in",
      "Dimensions": "16.4 × 7.6 in"
    }
  },
  {
    "id": "paddle-02",
    "name": "Vatic Pro PRISM Flash 16mm",
    "description": "A control-oriented hybrid paddle with a textured carbon surface and foam-injected walls, suitable for resets and placement.",
    "price": 6990,
    "category": "Paddles",
    "image": "/images/products/paddle-02.jpg",
    "specifications": {
      "Brand": "Vatic Pro",
      "Core thickness": "16 mm",
      "Face material": "Raw TORAY T700 carbon fiber",
      "Shape": "Flash",
      "Dimensions": "16.2 × 7.7 in",
      "Handle length": "5.3 in (standard)"
    }
  },
  {
    "id": "paddle-03",
    "name": "JOOLA Ben Johns Hyperion Pro IV 16mm",
    "description": "The curved Hyperion profile pairs a textured carbon surface with TechFlex Power construction for an all-court performance option.",
    "price": 16990,
    "category": "Paddles",
    "image": "/images/products/paddle-03.jpg",
    "specifications": {
      "Brand": "JOOLA",
      "Core thickness": "16 mm",
      "Face material": "Textured carbon fiber",
      "Average weight": "8.1 oz",
      "Dimensions": "16.5 × 7.5 in",
      "Handle length": "5.5 in"
    }
  },
  {
    "id": "bag-01",
    "name": "Selkirk Core Line Tour Backpack",
    "description": "A spacious tournament backpack with dedicated storage for paddles, shoes and everyday court essentials.",
    "price": 5490,
    "category": "Bags",
    "image": "/images/products/bag-01.jpg",
    "specifications": {
      "Brand": "Selkirk",
      "Dimensions": "14 × 11 × 20.5 in",
      "Paddle pouch": "Up to 2 paddles",
      "Shoe compartment": "Ventilated",
      "Laptop sleeve": "Up to 15 in",
      "Color": "Black"
    }
  },
  {
    "id": "bag-02",
    "name": "JOOLA Tour Elite Pickleball Bag",
    "description": "A versatile gear bag that can be carried as a duffle or backpack, with insulated paddle storage and separate space for footwear.",
    "price": 5990,
    "category": "Bags",
    "image": "/images/products/bag-02.jpg",
    "specifications": {
      "Brand": "JOOLA",
      "Capacity": "45 L",
      "Dimensions": "21.25 × 11.75 × 11 in",
      "Paddle compartments": "2 thermal compartments",
      "Carry style": "Backpack / duffle",
      "Color": "Black / JOOLA Yellow"
    }
  },
  {
    "id": "bag-03",
    "name": "Franklin Pickleball Sling Bag",
    "description": "A portable sling for carrying paddles, balls, a bottle and personal belongings to the court.",
    "price": 2490,
    "category": "Bags",
    "image": "/images/products/bag-03.jpg",
    "specifications": {
      "Brand": "Franklin",
      "Carry style": "Sling",
      "Paddle capacity": "Up to 6",
      "Ball capacity": "Up to 6",
      "Personal storage": "Felt-lined pocket",
      "Bottle storage": "Yes"
    }
  },
  {
    "id": "ball-01",
    "name": "Franklin X-40 Outdoor Pickleballs — 3 Pack",
    "description": "A set of outdoor balls with a one-piece molded shell and drilled holes for recreational and competitive play.",
    "price": 590,
    "category": "Balls",
    "image": "/images/products/ball-01.jpg",
    "specifications": {
      "Brand": "Franklin",
      "Pack size": "3 balls",
      "Diameter": "74 mm",
      "Weight": "26 g per ball",
      "Hole count": "40",
      "Color": "Optic yellow"
    }
  },
  {
    "id": "ball-02",
    "name": "Selkirk Pro S1 Pickleballs — 4 Pack",
    "description": "The original Pro S1 ball features a 38-hole pattern and a firm response for regular court sessions.",
    "price": 990,
    "category": "Balls",
    "image": "/images/products/ball-02.jpg",
    "specifications": {
      "Brand": "Selkirk",
      "Pack size": "4 balls",
      "Hole count": "38",
      "Construction": "Rotomolded",
      "Color": "Matte green"
    }
  },
  {
    "id": "ball-03",
    "name": "JOOLA Primo Pickleballs — 4 Pack",
    "description": "Regulation-sized outdoor balls intended for training, recreational matches and competitive play.",
    "price": 790,
    "category": "Balls",
    "image": "/images/products/ball-03.jpg",
    "specifications": {
      "Brand": "JOOLA",
      "Pack size": "4 balls",
      "Diameter": "74 mm",
      "Weight": "26 g per ball",
      "Court type": "Outdoor"
    }
  },
  {
    "id": "accessory-01",
    "name": "Selkirk Sport Tacky Overgrip — 3 Pack",
    "description": "Replacement overgrips for refreshing the feel of a pickleball paddle handle.",
    "price": 490,
    "category": "Accessories",
    "image": "/images/products/accessory-01.jpg",
    "specifications": {
      "Brand": "Selkirk",
      "Pack size": "3 grips",
      "Type": "Overgrip",
      "Feel": "Tacky",
      "Color": "Black"
    }
  },
  {
    "id": "accessory-02",
    "name": "JOOLA Pro IV Edge Guard Tape — Hyperion",
    "description": "Protective tape designed to cover the paddle edge guard and help limit everyday scuffs.",
    "price": 690,
    "category": "Accessories",
    "image": "/images/products/accessory-02.jpg",
    "specifications": {
      "Brand": "JOOLA",
      "Type": "Edge guard tape",
      "Variant": "Hyperion Pro IV",
      "Width": "28 mm",
      "Length": "80 cm"
    }
  },
  {
    "id": "accessory-03",
    "name": "Selkirk Sport Tacky Grip Towel",
    "description": "A grip-conditioning towel for players who want to improve handle traction during play.",
    "price": 590,
    "category": "Accessories",
    "image": "/images/products/accessory-03.jpg",
    "specifications": {
      "Brand": "Selkirk",
      "Type": "Grip-conditioning towel",
      "Application": "Hands and paddle grips",
      "Purpose": "Grip traction and moisture resistance",
      "Care": "Apply sparingly at first"
    }
  }
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(
  category: Product["category"],
): Product[] {
  return products.filter((product) => product.category === category)
}
