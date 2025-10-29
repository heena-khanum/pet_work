import Order from "../models/Order.js";

const COMMISSION_RATE = 0.25; // 25%
const DELIVERY_PAYOUT = 50;   // Example: Rs. 50 per delivery

export const createOrder = async (req, res) => {
  const { shop, products, totalAmount, deliveryAddress, deliveryCoordinates, deliveryFee } = req.body;
  const userId = req.user.id;

  const order = await Order.create({
    user: userId,
    shop,
    products,
    totalAmount,
    deliveryAddress,
    deliveryCoordinates,
    deliveryFee,
    paymentStatus: "unpaid"
  });

  res.status(201).json(order);
};

export const markOrderPaid = async (req, res) => {
  const { id } = req.params;
  const order = await Order.findById(id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  // Calculate splits
  const foodTotal = order.totalAmount;
  const deliveryFee = order.deliveryFee || 0;
  const platformCommission = foodTotal * COMMISSION_RATE;
  const restaurantPayout = foodTotal - platformCommission;
  const deliveryPayout = DELIVERY_PAYOUT;

  // Update order
  order.platformCommission = platformCommission;
  order.restaurantPayout = restaurantPayout;
  order.deliveryPayout = deliveryPayout;
  order.totalPaidByCustomer = foodTotal + deliveryFee;
  order.paymentStatus = "paid";
  order.status = "paid";
  await order.save();

  res.json({
    message: "Order marked as paid and splits recorded",
    order,
  });
};

export const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
  res.json(order);
};

export const trackOrder = async (req, res) => {
  const { id } = req.params;
  const order = await Order.findById(id).populate("products.product");
  res.json(order);
};