import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import PetCard from "@/components/PetCard";
import ProductCard from "@/components/ProductCard";
import ShopCard from "@/components/ShopCard";
import PetDetailsDrawer from "@/components/PetDetailsDrawer";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockShops, mockPets, mockProducts, Pet } from "@/data/mockData";
import heroImage from "@/assets/hero-pets.jpg";
import { toast } from "sonner";

export default function Index() {
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handlePetDetails = (pet: Pet) => {
    setSelectedPet(pet);
    setIsDrawerOpen(true);
  };

  const handleAddToCart = () => {
    toast.success("Added to cart!");
    setIsDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[400px] overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Happy pets"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/40" />
        </div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-bold text-foreground mb-4"
          >
            Find Your Perfect <span className="text-primary">Pet Companion</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-muted-foreground mb-6"
          >
            Discover nearby pet shops, adopt loving companions, and order everything your pet needs
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative max-w-md"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for pets, food, or accessories..."
              className="pl-10 h-12 bg-card/95 backdrop-blur"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Category Tabs */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="pets" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-4">
              <TabsTrigger value="pets">Pets</TabsTrigger>
              <TabsTrigger value="food">Food</TabsTrigger>
              <TabsTrigger value="essentials">Essentials</TabsTrigger>
              <TabsTrigger value="shops">Shops</TabsTrigger>
            </TabsList>

            <TabsContent value="pets" className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Available Pets</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockPets.slice(0, 6).map((pet, index) => (
                  <motion.div
                    key={pet.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <PetCard
                      pet={pet}
                      onDetailsClick={() => handlePetDetails(pet)}
                    />
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="food" className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Pet Food & Treats</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {mockProducts
                  .filter((p) => p.category === "Food")
                  .map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <ProductCard
                        product={product}
                        onAddToCart={() => toast.success("Added to cart!")}
                      />
                    </motion.div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="essentials" className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Pet Essentials</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {mockProducts
                  .filter((p) => ["Accessories", "Furniture", "Grooming"].includes(p.category))
                  .map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <ProductCard
                        product={product}
                        onAddToCart={() => toast.success("Added to cart!")}
                      />
                    </motion.div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="shops" className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Featured Pet Shops</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockShops
                  .filter((shop) => shop.featured)
                  .map((shop, index) => (
                    <motion.div
                      key={shop.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <ShopCard
                        shop={shop}
                        onClick={() => navigate(`/shop/${shop.id}`)}
                      />
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <PetDetailsDrawer
        pet={selectedPet}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
