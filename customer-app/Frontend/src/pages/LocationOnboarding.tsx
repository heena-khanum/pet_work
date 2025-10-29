import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function LocationOnboarding() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");

  const handleLocationSubmit = () => {
    if (location.trim()) {
      toast.success(`Location set to ${location}`);
      navigate("/");
    } else {
      toast.error("Please enter a location");
    }
  };

  const handleDetectLocation = () => {
    toast.success("Location detected: Mumbai, India");
    setTimeout(() => navigate("/"), 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full space-y-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <div className="w-24 h-24 mx-auto bg-gradient-primary rounded-full flex items-center justify-center mb-6 shadow-glow">
            <MapPin className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-3">Welcome to PetNest</h1>
          <p className="text-muted-foreground text-lg">
            Find the best pet shops, pets, and supplies near you
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Enter your delivery location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLocationSubmit()}
              className="pl-10 h-12 text-base"
            />
          </div>

          <Button onClick={handleLocationSubmit} size="lg" className="w-full">
            Continue
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button
            onClick={handleDetectLocation}
            variant="outline"
            size="lg"
            className="w-full gap-2"
          >
            <MapPin className="w-4 h-4" />
            Detect my location
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
