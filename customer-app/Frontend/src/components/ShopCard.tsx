import { Star, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Shop } from "@/data/mockData";

interface ShopCardProps {
  shop: Shop;
  onClick?: () => void;
}

export default function ShopCard({ shop, onClick }: ShopCardProps) {
  return (
    <Card
      onClick={onClick}
      className="group cursor-pointer overflow-hidden border-0 transition-all hover:scale-[1.02] hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={shop.image}
          alt={shop.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-110"
        />
        {shop.featured && (
          <Badge className="absolute right-2 top-2 bg-accent text-white">
            Featured
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {shop.name}
          </h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="font-medium text-foreground">{shop.rating}</span>
              <span>({shop.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{shop.deliveryTime}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{shop.distance}</p>
          <div className="flex flex-wrap gap-1">
            {shop.categories.slice(0, 3).map((category) => (
              <Badge key={category} variant="secondary" className="text-xs">
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
