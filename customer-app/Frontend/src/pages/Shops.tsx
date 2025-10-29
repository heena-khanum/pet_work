import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import ShopCard from "@/components/ShopCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Filter, X } from "lucide-react";
import { mockShops } from "@/data/mockData";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Shops() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [maxDistance, setMaxDistance] = useState([10]);
  const [minRating, setMinRating] = useState([0]);

  const filteredShops = mockShops.filter((shop) => {
    const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.categories.some((cat) => cat.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDistance = parseFloat(shop.distance) <= maxDistance[0];
    const matchesRating = shop.rating >= minRating[0];

    return matchesSearch && matchesDistance && matchesRating;
  });

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Search</Label>
        <Input
          placeholder="Search shops..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Maximum Distance: {maxDistance[0]} km</Label>
        <Slider
          value={maxDistance}
          onValueChange={setMaxDistance}
          min={1}
          max={20}
          step={0.5}
        />
      </div>

      <div className="space-y-2">
        <Label>Minimum Rating: {minRating[0]}</Label>
        <Slider
          value={minRating}
          onValueChange={setMinRating}
          min={0}
          max={5}
          step={0.1}
        />
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSearchQuery("");
          setMaxDistance([10]);
          setMinRating([0]);
        }}
      >
        <X className="mr-2 h-4 w-4" />
        Clear Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Pet Shops Near You</h1>
            <p className="mt-2 text-muted-foreground">
              {filteredShops.length} shops available
            </p>
          </div>

          {/* Mobile Filter Button */}
          <Sheet>
            <SheetTrigger asChild>
              <Button className="gap-2 lg:hidden">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden w-80 shrink-0 lg:block">
            <div className="sticky top-24 rounded-2xl border bg-card p-6">
              <h2 className="mb-6 text-lg font-semibold">Filters</h2>
              <FilterContent />
            </div>
          </aside>

          {/* Shop Grid */}
          <div className="flex-1">
            {filteredShops.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredShops.map((shop, index) => (
                  <motion.div
                    key={shop.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ShopCard
                      shop={shop}
                      onClick={() => navigate(`/shop/${shop.id}`)}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex h-96 items-center justify-center rounded-2xl border bg-card">
                <div className="text-center">
                  <p className="text-lg font-medium text-muted-foreground">
                    No shops found
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your filters
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
