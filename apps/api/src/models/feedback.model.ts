import { Schema, model } from "mongoose";
import { FEEDBACK_CATEGORIES } from "@app/shared";

const feedbackSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    category: { type: String, enum: FEEDBACK_CATEGORIES, required: true },
    message: { type: String, required: true },
    rating: Number,
    pageUrl: String,
    status: { type: String, enum: ["open", "in-progress", "closed"], default: "open" },
  },
  { timestamps: true },
);

export const Feedback = model("Feedback", feedbackSchema);
