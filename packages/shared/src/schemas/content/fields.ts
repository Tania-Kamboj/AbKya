import { z } from "zod";
import { STREAM_SLUGS } from "../../constants/streams";

export const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use kebab-case");

export const text = z.string().trim().min(1);

export const list = z.array(text).default([]);

export const slugs = z.array(slug).default([]);

export const stream = z.enum(STREAM_SLUGS);
