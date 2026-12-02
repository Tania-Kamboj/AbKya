import { RateHit } from "../models";

/** Adds one hit; starts a new window if the old one has ended. */
export async function increment(id: string, windowMs: number) {
  const now = new Date();
  const doc = await RateHit.findOneAndUpdate(
    { _id: id },
    [
      {
        $set: {
          hits: { $cond: [{ $gt: ["$expireAt", now] }, { $add: ["$hits", 1] }, 1] },
          expireAt: { $cond: [{ $gt: ["$expireAt", now] }, "$expireAt", new Date(now.getTime() + windowMs)] },
        },
      },
    ],
    { upsert: true, returnDocument: "after", updatePipeline: true },
  );
  return { totalHits: doc!.hits, resetTime: doc!.expireAt };
}

export const decrement = (id: string) => RateHit.updateOne({ _id: id }, { $inc: { hits: -1 } });
export const reset = (id: string) => RateHit.deleteOne({ _id: id });
