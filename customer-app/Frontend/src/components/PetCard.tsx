import { Heart, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Pet } from "@/data/mockData";

interface PetCardProps {
  pet: Pet;
  onDetailsClick?: () => void;
}

export default function PetCard({ pet, onDetailsClick }: PetCardProps) {
  return (
    <Card className="group overflow-hidden border-0 transition-all hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={pet.image}
          alt={pet.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-110"
        />
        <Badge
          className={`absolute right-2 top-2 ${
            pet.type === "adopt"
              ? "bg-gradient-to-br from-pink-500 to-rose-500 text-white"
              : "bg-primary text-white"
          }`}
        >
          {pet.type === "adopt" ? "Adopt" : "Buy"}
        </Badge>
        <Button
          size="icon"
          variant="secondary"
          className="absolute left-2 top-2 h-8 w-8 rounded-full"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{pet.name}</h3>
              <p className="text-sm text-muted-foreground">{pet.breed}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={onDetailsClick}
              className="h-8 w-8"
            >
              <Info className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <p>{pet.age}</p>
              <p className="capitalize">{pet.gender}</p>
            </div>
            {pet.vaccinated && (
              <Badge variant="outline" className="text-xs">
                Vaccinated
              </Badge>
            )}
          </div>
          <div className="flex items-center justify-between pt-2">
            <p className="text-xl font-bold text-primary">
              {pet.type === "adopt" ? "Free" : `₹${pet.price.toLocaleString()}`}
            </p>
            <Button size="sm">
              {pet.type === "adopt" ? "Adopt Now" : "Add to Cart"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
