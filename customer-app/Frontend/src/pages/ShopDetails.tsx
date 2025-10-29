import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import PetCard from "@/components/PetCard";
import ProductCard from "@/components/ProductCard";
import PetDetailsDrawer from "@/components/PetDetailsDrawer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, MapPin, Clock, Phone, ArrowLeft } from "lucide-react";
import { mockShops, mockPets, mockProducts, type Pet } from "@/data/mockData";
import { toast } from "sonner";

export default function ShopDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const shop = mockShops.find((s) => s.id === id);
  const shopPets = mockPets.filter((p) => p.shopId === id);
  const shopProducts = mockProducts.filter((p) => p.shopId === id);

  if (!shop) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex h-96 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Shop not found</h1>
            <Button className="mt-4" onClick={() => navigate("/shops")}>
              Back to Shops
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handlePetDetailsClick = (pet: Pet) => {
    setSelectedPet(pet);
    setIsDrawerOpen(true);
  };

  const handleAddToCart = (itemName: string) => {
    toast.success(`${itemName} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Shop Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            className="mb-4 gap-2"
            onClick={() => navigate("/shops")}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shops
          </Button>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="h-48 w-full overflow-hidden rounded-2xl lg:h-64 lg:w-96">
              <img
                src={shop.image}
                alt={shop.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground">{shop.name}</h1>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="text-lg font-semibold text-foreground">
                      {shop.rating}
                    </span>
                    <span>({shop.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span>{shop.distance}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <span>{shop.deliveryTime}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {shop.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-muted px-4 py-1.5 text-sm font-medium"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <Button className="gap-2">
                <Phone className="h-4 w-4" />
                Contact Shop
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="pets" className="space-y-8">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="pets">Pets ({shopPets.length})</TabsTrigger>
            <TabsTrigger value="products">Products ({shopProducts.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pets" className="space-y-6">
            {shopPets.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {shopPets.map((pet, index) => (
                  <motion.div
                    key={pet.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <PetCard
                      pet={pet}
                      onDetailsClick={() => handlePetDetailsClick(pet)}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-2xl border bg-card">
                <p className="text-muted-foreground">No pets available at this shop</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            {shopProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {shopProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={() => handleAddToCart(product.name)}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-2xl border bg-card">
                <p className="text-muted-foreground">No products available at this shop</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <PetDetailsDrawer
        pet={selectedPet}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onAddToCart={() => {
          if (selectedPet) {
            handleAddToCart(selectedPet.name);
            setIsDrawerOpen(false);
          }
        }}
      />
    </div>
  );
}
