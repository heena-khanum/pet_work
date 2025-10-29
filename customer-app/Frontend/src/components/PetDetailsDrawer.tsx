import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, CheckCircle2 } from "lucide-react";
import type { Pet } from "@/data/mockData";

interface PetDetailsDrawerProps {
  pet: Pet | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: () => void;
}

export default function PetDetailsDrawer({
  pet,
  isOpen,
  onClose,
  onAddToCart,
}: PetDetailsDrawerProps) {
  if (!pet) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <div className="relative -mx-6 -mt-6 mb-4 h-64 overflow-hidden">
            <img
              src={pet.image}
              alt={pet.name}
              className="h-full w-full object-cover"
            />
            <Badge
              className={`absolute right-4 top-4 ${
                pet.type === "adopt"
                  ? "bg-gradient-to-br from-pink-500 to-rose-500 text-white"
                  : "bg-primary text-white"
              }`}
            >
              {pet.type === "adopt" ? "For Adoption" : "For Sale"}
            </Badge>
          </div>
          <SheetTitle className="text-2xl">{pet.name}</SheetTitle>
          <SheetDescription className="text-base">{pet.breed}</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Age</p>
                <p className="font-medium">{pet.age}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Gender</p>
                <p className="font-medium capitalize">{pet.gender}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Category</p>
                <p className="font-medium capitalize">{pet.category}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Vaccination</p>
                <div className="flex items-center gap-1">
                  {pet.vaccinated ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-600">Yes</span>
                    </>
                  ) : (
                    <span className="font-medium text-muted-foreground">No</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {pet.description}
            </p>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Price</span>
              <span className="text-3xl font-bold text-primary">
                {pet.type === "adopt" ? "Free" : `₹${pet.price.toLocaleString()}`}
              </span>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="lg" className="flex-1">
                <Heart className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button size="lg" className="flex-1" onClick={onAddToCart}>
                {pet.type === "adopt" ? "Adopt Now" : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
