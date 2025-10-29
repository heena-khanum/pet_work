import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Package, CheckCircle2, Truck, Home } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const orderSteps = [
  { label: "Order Placed", icon: CheckCircle2, completed: true, time: "2:30 PM" },
  { label: "Confirmed", icon: CheckCircle2, completed: true, time: "2:35 PM" },
  { label: "Out for Delivery", icon: Truck, completed: false, time: "" },
  { label: "Delivered", icon: Home, completed: false, time: "" },
];

export default function OrderTracking() {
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
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Track Order</h1>
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500">
              In Progress
            </Badge>
          </div>

          {/* Order Info */}
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <div className="flex items-center gap-3 mb-4">
              <Package className="w-6 h-6 text-primary" />
              <div>
                <p className="font-semibold">Order #12345</p>
                <p className="text-sm text-muted-foreground">Placed on Dec 28, 2024</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Expected delivery: Today, 5:00 PM - 6:00 PM
            </p>
          </div>

          {/* Tracking Steps */}
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <h2 className="text-xl font-semibold mb-6">Order Status</h2>
            <div className="space-y-6">
              {orderSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed
                        ? "bg-gradient-primary text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 pb-6 border-l-2 border-dashed border-muted ml-5 pl-6 relative">
                    {index < orderSteps.length - 1 && (
                      <div className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-primary to-transparent" />
                    )}
                    <div className="flex items-center justify-between">
                      <p
                        className={`font-medium ${
                          step.completed ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.time && (
                        <span className="text-sm text-muted-foreground">{step.time}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <h2 className="text-lg font-semibold mb-3">Delivery Address</h2>
            <p className="text-muted-foreground">
              John Doe<br />
              123 Pet Street, Andheri West<br />
              Mumbai, Maharashtra - 400058<br />
              Phone: +91 98765 43210
            </p>
          </div>

          <Button onClick={() => navigate("/")} variant="outline" className="w-full">
            Continue Shopping
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
