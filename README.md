🚀 AI-powered automation system designed for sustainable e-commerce platforms.

![Next.js](https://img.shields.io/badge/Next.js-Framework-black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![OpenAI](https://img.shields.io/badge/AI-OpenAI-blue)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![Tailwind](https://img.shields.io/badge/UI-TailwindCSS-38B2AC)
![License](https://img.shields.io/badge/License-MIT-yellow)

# 🌱 AI Powered Sustainable Commerce System

AI-powered modules designed to automate product catalog management, generate B2B proposals, produce sustainability impact reports, and support customers via WhatsApp.

This project demonstrates how AI can be integrated with real business logic to reduce manual effort in sustainable e-commerce platforms.

---

# 🚀 Objective

Build AI-powered modules that:

• Reduce manual catalog work  
• Improve B2B product proposal generation  
• Automate sustainability impact reporting  
• Provide automated WhatsApp customer support  

The system focuses on **structured AI outputs, production-ready architecture, and real business workflows.**

---

# 🧠 Implemented Modules

## ✅ Module 1 – AI Auto Category & Tag Generator

Automatically categorizes products and generates SEO tags.

### Features

• Auto-assign primary category  
• Suggest sub-category  
• Generate SEO tags (5–10)  
• Suggest sustainability filters  
• Return structured JSON output  
• Store output in database  

### Example Input

```
Product Name: Bamboo Toothbrush
Description: Eco friendly toothbrush made from bamboo handle
```

### Example AI Output

```json
{
  "category": "Personal Care",
  "sub_category": "Oral Care",
  "seo_tags": [
    "bamboo toothbrush",
    "eco friendly toothbrush",
    "plastic free toothbrush",
    "sustainable dental care"
  ],
  "sustainability_filters": [
    "plastic-free",
    "biodegradable",
    "eco-friendly"
  ]
}
```

---

## ✅ Module 4 – AI WhatsApp Support Bot

AI-powered WhatsApp assistant for customer support.

### Features

• Order status queries  
• Return policy answers  
• AI intent detection  
• Escalation for refund requests  
• Conversation logging  

### Example Interaction

User:

```
Where is my order #1023
```

Bot Response:

```
Your order #1023 has been shipped.

Tracking ID: TRK39210  
Expected Delivery: 12 March
```

---

# 🏗️ System Architecture

The system separates **AI logic, business logic, API layer, and database**.

```
                  +--------------------+
                  |      Frontend      |
                  |     Next.js UI     |
                  +----------+---------+
                             |
                             ▼
                   +------------------+
                   |   API Gateway    |
                   |  Next.js Routes  |
                   +--------+---------+
                            |
        +-------------------+-------------------+
        |                                       |
        ▼                                       ▼
+---------------+                    +-------------------+
|  AI Service   |                    | Business Logic    |
|  (OpenAI)     |                    | Validation        |
|               |                    | Budget Logic      |
+-------+-------+                    +---------+---------+
        |                                       |
        ▼                                       ▼
           +--------------------------------+
           |           Database             |
           |  Products / Orders / Logs     |
           +--------------------------------+
```

This architecture ensures **clean separation between AI services and business logic**, making the system scalable and production-ready.

---

# 📂 Project Structure

```
ai-commerce-system
│
├── app
│   ├── api
│   │   ├── ai
│   │   │   ├── categorize
│   │   │   ├── proposal
│   │   │   ├── impact
│   │   │
│   │   ├── whatsapp
│
├── services
│   ├── aiService.js
│   ├── categoryService.js
│   ├── proposalService.js
│   ├── impactService.js
│
├── models
│   ├── Product.js
│   ├── Conversation.js
│
├── lib
│   ├── logger.js
│   ├── db.js
│
├── screenshots
│
├── README.md
├── .gitignore
├── .env.example
└── package.json
```

---

# 🤖 AI Prompt Design

AI prompts are structured to ensure **consistent JSON outputs**.

Example prompt used for product categorization:

```
You are an ecommerce catalog AI.

Return structured JSON.

Product:
Bamboo Toothbrush

Tasks:
1. Assign primary category
2. Suggest sub category
3. Generate 5-10 SEO tags
4. Suggest sustainability filters

Categories:
Personal Care
Home
Kitchen
Packaging

Return JSON only.
```

---

# 🧾 AI Logging System

All AI requests and responses are logged for transparency and debugging.

Example log:

```json
{
 "prompt": "...",
 "response": "...",
 "timestamp": "2026-03-08"
}
```

---

# ⚙️ Environment Variables

Create a `.env` file based on `.env.example`.

```
OPENAI_API_KEY=

DATABASE_URL=

TWILIO_ACCOUNT_SID=

TWILIO_AUTH_TOKEN=

TWILIO_WHATSAPP_NUMBER=
```

---

# 🔌 API Endpoints

### Generate Product Category

POST `/api/ai/categorize`

Request

```json
{
 "product_name": "Bamboo Toothbrush",
 "description": "Eco friendly toothbrush made from bamboo"
}
```

Response

```json
{
 "category": "Personal Care",
 "sub_category": "Oral Care",
 "seo_tags": ["bamboo toothbrush","eco friendly toothbrush"],
 "sustainability_filters": ["plastic-free","biodegradable"]
}
```

---

### WhatsApp Bot Webhook

POST `/api/whatsapp`

Handles incoming WhatsApp messages and responds using AI intent detection.

---

# 🧩 Architecture For Remaining Modules

## Module 2 – AI B2B Proposal Generator

AI generates sustainable product bundles within a provided budget.

Example Output

```json
{
 "budget": 5000,
 "product_mix": [
  {"product": "Reusable Bottles", "quantity": 100},
  {"product": "Bamboo Toothbrush", "quantity": 200}
 ],
 "impact_summary": "This proposal replaces approximately 3000 plastic items."
}
```

---

## Module 3 – AI Impact Reporting Generator

Logic-based sustainability reporting.

Example Output

```json
{
 "plastic_saved_kg": 2.5,
 "carbon_avoided_kg": 6.3,
 "impact_statement": "Your order prevented 2500g of plastic waste."
}
```

---

# 🛠️ Tech Stack

### Frontend
• Next.js  
• React  
• TailwindCSS  

### Backend
• Node.js  
• Express / Next.js API routes  

### AI Integration
• OpenAI API  

### Database
• MongoDB / PostgreSQL / Prisma  

### Messaging
• Twilio WhatsApp API

---

# ⚡ Installation

Clone the repository

```
git clone https://github.com/yourusername/ai-commerce-system.git
```

Install dependencies

```
npm install
```

Create environment file

```
cp .env.example .env
```

Run development server

```
npm run dev
```

Open in browser

```
http://localhost:3000
```

---

# 🎥 Demo Video

The demo video explains:

1️⃣ Project overview  
2️⃣ System architecture  
3️⃣ AI category generator demo  
4️⃣ WhatsApp bot demo  
5️⃣ JSON structured outputs  

---

# 📌 Key Highlights

• Structured AI outputs  
• Real business logic integration  
• Clean architecture  
• AI prompt engineering  
• Scalable design  

---

# 📬 Author

**Aman Qureshi**  
Full Stack JavaScript Developer (M/PERN Stack)

---