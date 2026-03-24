import express from "express";
import mongoose from "mongoose";
import Stripe from "stripe";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import User from "./server/models/User";
import Subscription from "./server/models/Subscription";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Stripe initialization
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/dubai-karat";
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Middleware
app.use(cors());

// Stripe Webhook needs raw body
app.post("/api/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig as string,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch (err: any) {
    console.error(`❌ Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const plan = session.metadata?.plan;

    if (userId && plan) {
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1); // 1 month subscription

      // Update User
      await User.findByIdAndUpdate(userId, {
        $set: {
          plan: plan as any,
          subscriptionEnd: endDate
        }
      }, { new: true });

      // Create Subscription record
      await Subscription.create({
        userId,
        plan,
        amount: session.amount_total ? session.amount_total / 100 : 0,
        status: "active",
        paymentId: session.id,
        endDate
      });

      console.log(`✅ Subscription activated for user ${userId} (Plan: ${plan})`);
    }
  }

  res.json({ received: true });
});

// JSON middleware for other routes
app.use(express.json());

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Dubai Karat API is running" });
});

// Create Stripe Checkout Session
app.post("/api/create-checkout", async (req, res) => {
  const { plan, userId } = req.body;

  const prices: Record<string, number> = {
    basic: 29,
    pro: 99,
    vip: 299
  };

  if (!prices[plan]) {
    return res.status(400).json({ error: "Invalid plan" });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      line_items: [
        {
          price_data: {
            currency: "aed",
            product_data: {
              name: `Dubai Karat ${plan.toUpperCase()}`,
              description: `Subscription for ${plan} plan`,
            },
            unit_amount: prices[plan] * 100, // Amount in fils
            recurring: { interval: "month" }
          },
          quantity: 1
        }
      ],
      metadata: {
        userId: userId || "demo_user", // Fallback for demo
        plan: plan
      },
      success_url: `${process.env.APP_URL || "http://localhost:3000"}/?success=true`,
      cancel_url: `${process.env.APP_URL || "http://localhost:3000"}/?canceled=true`,
    });

    res.json({ url: session.url });
  } catch (err: any) {
    console.error("❌ Stripe Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
