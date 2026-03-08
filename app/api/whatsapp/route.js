import { prisma } from "@/lib/prisma";

export async function POST(req) {

  // Twilio sends x-www-form-urlencoded
  const body = await req.text();
  const params = new URLSearchParams(body);

  const message = (params.get("Body") || "").toLowerCase().trim();
  const phone = params.get("From") || "unknown";

  console.log("Incoming message:", message);

  let reply = "";
  let productMessages = "";

  // MENU
  if (message === "hi" || message === "hello" || message === "menu") {

    reply = `👋 Welcome to AI Store Support

1️⃣ Track Order
2️⃣ Browse Products
3️⃣ Return Policy
4️⃣ Talk to Human

Reply with the number.`;

  }

  // TRACK ORDER
  else if (message === "1" || message.includes("order")) {

    const orderIdMatch = message.match(/\d+/);

    if (orderIdMatch) {

      const orderId = Number(orderIdMatch[0]);

      const order = await prisma.order.findUnique({
        where: { orderId: orderId }
      });

      if (order) {
        reply = `📦 Your order ${orderId} is ${order.status}`;
      } else {
        reply = "❌ Order not found.";
      }

    } else {

      reply = "Please send your order number like:\n\norder 101";

    }

  }

  // PRODUCT BROWSING
  else if (
    message === "2" ||
    message.includes("laptop") ||
    message.includes("phone")
  ) {

    const keyword = message.includes("laptop")
      ? "laptop"
      : message.includes("phone")
      ? "phone"
      : "electronics";

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { category: keyword },
          { subcategory: keyword },
          { tags: { has: keyword } }
        ]
      },
      take: 3
    });

    if (products.length > 0) {

      products.forEach((p) => {

        productMessages += `
<Message>
📦 ${p.name}

${p.description?.slice(0,100) || ""}

🔗 ${p.productUrl || "https://yourstore.com"}
</Message>`;

      });

    } else {

      reply = "No products found.";

    }

  }

  // RETURN POLICY
  else if (message === "3" || message.includes("return")) {

    reply = "🔁 You can return products within 7 days of delivery.";

  }

  // HUMAN SUPPORT
  else if (
    message === "4" ||
    message.includes("refund") ||
    message.includes("complaint")
  ) {

    reply = `⚠️ Your request has been forwarded to our support team.
A human agent will contact you shortly.`;

  }

  // DEFAULT
  else {

    reply = "Type *menu* to see available options.";

  }

  // SAVE CONVERSATION
  try {

    await prisma.conversation.create({
      data: {
        phone,
        message,
        reply: reply || "product response"
      }
    });

  } catch (err) {

    console.error("Conversation save error:", err);

  }

  console.log("Reply:", reply);

  // TWIML XML RESPONSE
  let twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>`;

  if (reply) {
    twiml += `<Message>${reply}</Message>`;
  }

  if (productMessages) {
    twiml += productMessages;
  }

  if (!reply && !productMessages) {
    twiml += `<Message>OK</Message>`;
  }

  twiml += `</Response>`;

  return new Response(twiml.trim(), {
    headers: {
      "Content-Type": "application/xml"
    }
  });

}