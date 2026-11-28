import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
      maxLength: 120,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      maxLength: 30,
    },

    serviceType: {
      type: String,
      required: true,
      trim: true,
      maxLength: 100,
    },

    planId: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      maxLength: 3000,
    },

    budget: {
      type: String,
      trim: true,
      maxLength: 100,
    },

    expectedDelivery: {
      type: String,
      trim: true,
      maxLength: 100,
    },

    trackingCode: {
      type: String,
      unique: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["new", "reviewing", "quoted", "in_progress", "delivered", "canceled"],
      default: "new",
    },

    internalNotes: {
      type: String,
      trim: true,
      maxLength: 5000,
    },

    // Admin agreement / contract fields
    agreedPrice: {
      type: Number,
      default: null,
      min: 0,
    },

    contractText: {
      type: String,
      trim: true,
      maxLength: 20000,
      default: "",
    },

    contractDescription: {
      type: String,
      trim: true,
      maxLength: 5000,
      default: "",
    },
  },
  { timestamps: true },
);

schema.index({ createdAt: -1 });

export default mongoose.models.Order || mongoose.model("Order", schema);
