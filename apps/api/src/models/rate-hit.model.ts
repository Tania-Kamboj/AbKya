import { Schema, model } from "mongoose";

const rateSchema = new Schema({
  _id: { type: String, required: true },
  hits: { type: Number, default: 0 },
  expireAt: { type: Date, required: true, expires: 0 },
});

export const RateHit = model("RateHit", rateSchema);
