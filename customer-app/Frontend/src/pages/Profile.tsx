import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, User, MapPin, Heart, Package, Settings, LogOut } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { icon: Package, label: "My Orders", count: 3 },
  { icon: Heart, label: "Saved Pets", count: 5 },
  { icon: MapPin, label: "Saved Addresses", count: 2 },
  { icon: Settings, label: "Settings" },
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Profile Header */}
          <div className="bg-gradient-primary rounded-lg p-6 text-white shadow-glow">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 border-4 border-white/20">
                <AvatarFallback className="bg-white/20 text-white text-2xl">
                  JD
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">John Doe</h1>
                <p className="text-white/80">john.doe@example.com</p>
                <p className="text-white/80">+91 98765 43210</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="bg-card rounded-lg shadow-sm border overflow-hidden">
            {menuItems.map((item, index) => (
              <div key={index}>
                <motion.button
                  whileHover={{ backgroundColor: "hsl(var(--muted))" }}
                  className="w-full flex items-center justify-between p-4 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-primary" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.count && (
                    <span className="text-sm text-muted-foreground">{item.count}</span>
                  )}
                </motion.button>
                {index < menuItems.length - 1 && <Separator />}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-card rounded-lg p-4 text-center shadow-sm border">
              <p className="text-2xl font-bold text-primary">12</p>
              <p className="text-sm text-muted-foreground">Orders</p>
            </div>
            <div className="bg-card rounded-lg p-4 text-center shadow-sm border">
              <p className="text-2xl font-bold text-primary">5</p>
              <p className="text-sm text-muted-foreground">Saved</p>
            </div>
            <div className="bg-card rounded-lg p-4 text-center shadow-sm border">
              <p className="text-2xl font-bold text-primary">3</p>
              <p className="text-sm text-muted-foreground">Reviews</p>
            </div>
          </div>

          <Button variant="outline" className="w-full gap-2 text-destructive hover:text-destructive">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
