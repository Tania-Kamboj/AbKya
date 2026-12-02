import type { NewFeedback } from "../repositories/feedback.repository";
import * as feedback from "../repositories/feedback.repository";
import type { UserDoc } from "../models";
import { toFeedbackDto } from "../utils/mappers";
import { notifyFeedback } from "./notification.service";

export async function submit(user: UserDoc, data: Omit<NewFeedback, "userId">) {
  await feedback.create({ ...data, userId: user.id });
  await notifyFeedback(user, data);
}

export async function listMine(userId: string) {
  return (await feedback.findByUser(userId)).map(toFeedbackDto);
}
