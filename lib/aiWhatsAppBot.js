// lib/aiWhatsAppBot.js
import { OpenAI } from "openai";
import Conversation from "@/models/Conversation";
import { getOrderStatus } from "@/utils/order"; // You will create this function to fetch order status from DB

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function processAIMessage(message, user) {
  const lowerMessage = message.toLowerCase();

  // 1️⃣ High-priority / refund escalation
  const urgentKeywords = ["refund", "cancel", "complaint"];
  if (urgentKeywords.some(k => lowerMessage.includes(k))) {
    const reply = "Your issue has been escalated. Our support team will contact you shortly.";
    await logConversation(user, message, reply);
    return reply;
  }

  // 2️⃣ Order status queries
  if (lowerMessage.includes("order")) {
    const status = await getOrderStatus(user); // fetch from database
    const reply = `Your order status: ${status}`;
    await logConversation(user, message, reply);
    return reply;
  }

  // 3️⃣ Return policy questions
  if (lowerMessage.includes("return") || lowerMessage.includes("refund policy")) {
    const reply = "You can return products within 7 days. Please follow our return policy page.";
    await logConversation(user, message, reply);
    return reply;
  }

  // 4️⃣ General AI responses
  const aiResponse = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: "You are a friendly e-commerce support assistant." },
      { role: "user", content: message }
    ],
  });

  const reply = aiResponse.choices[0].message.content;
  await logConversation(user, message, reply);
  return reply;
}

// Helper function to log conversation
async function logConversation(user, message, reply) {
  await Conversation.create({ user, message, reply });
}