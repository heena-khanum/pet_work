import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    shop: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
    products: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: Number
      }
    ],
    totalAmount: Number,
    deliveryAddress: String,
    deliveryCoordinates: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] }
    },
    paymentId: String,
    paymentStatus: { type: String, default: "unpaid" },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled", "paid"],
      default: "pending"
    },
    // Commission split fields
    platformCommission: Number,
    restaurantPayout: Number,
    deliveryFee: Number,
    deliveryPayout: Number,
    totalPaidByCustomer: Number
  },
  { timestamps: true }
);

orderSchema.index({ deliveryCoordinates: "2dsphere" });

export default mongoose.model("Order", orderSchema);