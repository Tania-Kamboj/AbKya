// The shape of each record stored in the database.
import { Schema, model, type HydratedDocument, type InferSchemaType } from "mongoose";
import { CLASS_LEVELS, STREAM_SLUGS } from "@app/shared";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    classLevel: { type: String, enum: [...CLASS_LEVELS, null], default: null },
    stream: { type: String, enum: [...STREAM_SLUGS, null], default: null },
    state: { type: String, default: "" },
    city: { type: String, default: "" },
    tokenVersion: { type: Number, default: 0 },
    resetHash: { type: String, index: true },
    resetExpires: Date,
    lastLoginAt: Date,
  },
  { timestamps: true },
);

export const User = model("User", userSchema);
export type UserDoc = HydratedDocument<InferSchemaType<typeof userSchema>>;
