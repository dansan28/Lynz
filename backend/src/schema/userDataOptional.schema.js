import {z} from "zod"

export const userDataOptionalSchema = z.object({
    username: z
        .string()
        .min(3, { message: "El username debe tener al menos 3 caracteres" })
        .max(30, { message: "El username no puede superar 30 caracteres" })
        .optional(),
    email: z.email({ message: "El email no es válido" }).optional(),
    password: z
        .string()
        .min(6, { message: "La contraseña debe tener al menos 6 caracteres" })
        .max(100, { message: "La contraseña es demasiado larga" })
        .optional(),
})