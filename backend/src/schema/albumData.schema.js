import {z} from "zod"

export const albumDataSchema = z.object({
  title: z.string(),
  releaseDate: z.iso.date(),
  coverUrl: z.url().optional(),
  label: z.string(),
  lengthSeconds: z.number().int().optional(),
  type: z.enum(["single", "album"]),
  artists: z.array(
    z.object({
      artistId: z.number().int(),
      role: z.enum(["owner", "primary", "feature"]),
    })
  ),
});