import { Schema, model } from "mongoose";

const contactSchema = new Schema(
  { name: String, email: String, subject: String, message: String, status: { type: String, default: "open" } },
  { timestamps: true },
);

export const ContactMessage = model("ContactMessage", contactSchema);
