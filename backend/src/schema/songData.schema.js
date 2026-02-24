import {z} from "zod"

export const songDataSchema = z.object({
    title: z.string(),
    albums: z.array(z.object({
        albumId: z.int(),
        tracknumber: z.int()
    })),
    artists: z.array(z.object({
        artistId: z.int(),
        role: z.enum(["primary", "feature"])
    }))
})