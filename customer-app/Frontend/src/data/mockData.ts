export interface Shop {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  distance: string;
  deliveryTime: string;
  categories: string[];
  image: string;
  featured?: boolean;
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  price: number;
  type: "adopt" | "buy";
  category: "dog" | "cat" | "bird" | "other";
  shopId: string;
  image: string;
  description: string;
  vaccinated: boolean;
  gender: "male" | "female";
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  shopId: string;
  image: string;
  description: string;
  inStock: boolean;
  rating: number;
}

export const mockShops: Shop[] = [
  {
    id: "1",
    name: "Pawsome Pet Paradise",
    rating: 4.8,
    reviewCount: 245,
    distance: "2.3 km",
    deliveryTime: "30-40 mins",
    categories: ["Dogs", "Cats", "Pet Food"],
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "2",
    name: "Furry Friends Haven",
    rating: 4.6,
    reviewCount: 189,
    distance: "3.5 km",
    deliveryTime: "40-50 mins",
    categories: ["Birds", "Accessories", "Grooming"],
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "3",
    name: "Pet Carnival",
    rating: 4.9,
    reviewCount: 312,
    distance: "1.8 km",
    deliveryTime: "20-30 mins",
    categories: ["All Pets", "Food", "Toys"],
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "4",
    name: "Whiskers & Wags",
    rating: 4.5,
    reviewCount: 156,
    distance: "4.2 km",
    deliveryTime: "45-55 mins",
    categories: ["Cats", "Dogs", "Healthcare"],
    image: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=800&h=600&fit=crop",
  },
  {
    id: "5",
    name: "The Pet Emporium",
    rating: 4.7,
    reviewCount: 278,
    distance: "2.9 km",
    deliveryTime: "35-45 mins",
    categories: ["Premium Pets", "Exotic", "Accessories"],
    image: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=800&h=600&fit=crop",
  },
  {
    id: "6",
    name: "Bark & Meow Store",
    rating: 4.4,
    reviewCount: 134,
    distance: "5.1 km",
    deliveryTime: "50-60 mins",
    categories: ["Food", "Treats", "Training"],
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop",
  },
];

export const mockPets: Pet[] = [
  {
    id: "p1",
    name: "Max",
    breed: "Golden Retriever",
    age: "3 months",
    price: 45000,
    type: "buy",
    category: "dog",
    shopId: "1",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=600&h=600&fit=crop",
    description: "Friendly, energetic Golden Retriever puppy. Great with kids and other pets.",
    vaccinated: true,
    gender: "male",
  },
  {
    id: "p2",
    name: "Luna",
    breed: "Persian Cat",
    age: "2 months",
    price: 25000,
    type: "buy",
    category: "cat",
    shopId: "1",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=600&fit=crop",
    description: "Beautiful Persian kitten with stunning blue eyes. Very affectionate.",
    vaccinated: true,
    gender: "female",
  },
  {
    id: "p3",
    name: "Buddy",
    breed: "Labrador",
    age: "1 year",
    price: 0,
    type: "adopt",
    category: "dog",
    shopId: "3",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop",
    description: "Loving Labrador looking for a forever home. House trained and obedient.",
    vaccinated: true,
    gender: "male",
  },
  {
    id: "p4",
    name: "Tweety",
    breed: "Canary",
    age: "6 months",
    price: 3500,
    type: "buy",
    category: "bird",
    shopId: "2",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=600&fit=crop",
    description: "Beautiful singing canary with vibrant yellow feathers.",
    vaccinated: false,
    gender: "male",
  },
  {
    id: "p5",
    name: "Bella",
    breed: "Siamese Cat",
    age: "4 months",
    price: 18000,
    type: "buy",
    category: "cat",
    shopId: "4",
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600&h=600&fit=crop",
    description: "Elegant Siamese kitten with stunning blue eyes. Playful and loving.",
    vaccinated: true,
    gender: "female",
  },
  {
    id: "p6",
    name: "Rocky",
    breed: "German Shepherd",
    age: "5 months",
    price: 55000,
    type: "buy",
    category: "dog",
    shopId: "5",
    image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=600&h=600&fit=crop",
    description: "Intelligent and loyal German Shepherd puppy. Great guard dog potential.",
    vaccinated: true,
    gender: "male",
  },
];

export const mockProducts: Product[] = [
  {
    id: "prod1",
    name: "Premium Dog Food - 10kg",
    price: 2499,
    category: "Food",
    shopId: "1",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&h=600&fit=crop",
    description: "Nutritious premium dog food with real chicken and vegetables.",
    inStock: true,
    rating: 4.7,
  },
  {
    id: "prod2",
    name: "Cat Litter Box",
    price: 1299,
    category: "Accessories",
    shopId: "1",
    image: "https://images.unsplash.com/photo-1591768575525-e260cc74c4b7?w=600&h=600&fit=crop",
    description: "Self-cleaning cat litter box with odor control.",
    inStock: true,
    rating: 4.5,
  },
  {
    id: "prod3",
    name: "Interactive Dog Toy Set",
    price: 899,
    category: "Toys",
    shopId: "3",
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&h=600&fit=crop",
    description: "Set of 5 durable interactive toys to keep your dog entertained.",
    inStock: true,
    rating: 4.8,
  },
  {
    id: "prod4",
    name: "Bird Cage Premium",
    price: 4999,
    category: "Accessories",
    shopId: "2",
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&h=600&fit=crop",
    description: "Spacious premium bird cage with feeding bowls and perches.",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "prod5",
    name: "Cat Scratching Post",
    price: 1599,
    category: "Furniture",
    shopId: "4",
    image: "https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2?w=600&h=600&fit=crop",
    description: "Tall scratching post with multiple levels and toys.",
    inStock: true,
    rating: 4.4,
  },
  {
    id: "prod6",
    name: "Pet Shampoo Set",
    price: 599,
    category: "Grooming",
    shopId: "2",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop",
    description: "Gentle shampoo and conditioner set for all pet types.",
    inStock: true,
    rating: 4.7,
  },
];

export const categories = [
  { id: "adopt", name: "Adopt a Pet", icon: "heart", color: "bg-gradient-to-br from-pink-500 to-rose-500" },
  { id: "buy", name: "Buy a Pet", icon: "shopping-bag", color: "bg-gradient-to-br from-primary to-primary-glow" },
  { id: "food", name: "Pet Food", icon: "utensils", color: "bg-gradient-to-br from-secondary to-teal-400" },
  { id: "accessories", name: "Accessories", icon: "package", color: "bg-gradient-to-br from-accent to-yellow-400" },
];
