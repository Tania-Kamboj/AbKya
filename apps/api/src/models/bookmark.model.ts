import { Schema, model } from "mongoose";
import { ITEM_TYPES } from "@app/shared";

const bookmarkSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    itemType: { type: String, enum: ITEM_TYPES, required: true },
    itemSlug: { type: String, required: true },
  },
  { timestamps: true },
);
bookmarkSchema.index({ userId: 1, itemType: 1, itemSlug: 1 }, { unique: true });

export const Bookmark = model("Bookmark", bookmarkSchema);
