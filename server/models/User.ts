import mongoose, { Document, Model } from "mongoose";

export interface IUser extends Document {
  name?: string;
  email: string;
  phone?: string;
  password?: string;
  plan: "free" | "basic" | "pro" | "vip";
  subscriptionEnd?: Date;
  wallet: {
    gold: number;
    silver: number;
    cash: number;
    crypto: number;
  };
}

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  phone: String,
  password: { type: String },

  plan: {
    type: String,
    enum: ["free", "basic", "pro", "vip"],
    default: "free"
  },

  subscriptionEnd: Date,

  wallet: {
    gold: { type: Number, default: 0 },
    silver: { type: Number, default: 0 },
    cash: { type: Number, default: 0 },
    crypto: { type: Number, default: 0 }
  }
}, { timestamps: true });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", userSchema);
export default User;
