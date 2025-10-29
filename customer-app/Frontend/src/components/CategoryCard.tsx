import { Heart, ShoppingBag, Utensils, Package } from "lucide-react";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  id: string;
  name: string;
  icon: string;
  color: string;
  onClick?: () => void;
}

const iconMap = {
  heart: Heart,
  "shopping-bag": ShoppingBag,
  utensils: Utensils,
  package: Package,
};

export default function CategoryCard({ name, icon, color, onClick }: CategoryCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || Package;

  return (
    <Card
      onClick={onClick}
      className="group cursor-pointer overflow-hidden border-0 transition-all hover:scale-105 hover:shadow-lg"
    >
      <div className={`${color} relative h-32 p-4 text-white`}>
        <div className="flex h-full flex-col justify-between">
          <Icon className="h-8 w-8 transition-transform group-hover:scale-110" />
          <h3 className="text-lg font-semibold">{name}</h3>
        </div>
      </div>
    </Card>
  );
}
