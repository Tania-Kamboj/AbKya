import { CLASS_LEVELS, ITEM_TYPES } from "../constants/options";
import { STREAM_SLUGS } from "../constants/streams";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  classLevel: (typeof CLASS_LEVELS)[number] | null;
  stream: (typeof STREAM_SLUGS)[number] | null;
  state: string;
  city: string;
}

export interface BookmarkDto {
  itemType: (typeof ITEM_TYPES)[number];
  itemSlug: string;
  createdAt: string;
}

export interface FeedbackDto {
  id: string;
  category: string;
  message: string;
  status: string;
  createdAt: string;
}
