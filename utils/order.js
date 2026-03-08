// utils/order.js
import Order from "@/models/Order"; // Your order model

export async function getOrderStatus(userPhone) {
  const order = await Order.findOne({ userPhone }).sort({ createdAt: -1 });
  if (!order) return "No orders found.";
  return `Order #${order._id} is ${order.status}`;
}