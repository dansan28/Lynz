import {z} from "zod"

export const artistDataSchema = z.object({
    name: z.string(),
    type: z.enum(["solo", "band"]),
    country: z.string().optional(),
    startYear: z.int().optional(),
    endYear: z.int().optional(),
    bio: z.string().optional(),
    imageUrl: z.string().optional()
})





/*id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING, allowNull: false },
      type: { type: DataTypes.ENUM("solo", "band"), allowNull: false },
      country: DataTypes.STRING,
      startYear: DataTypes.INTEGER,
      endYear: DataTypes.INTEGER,
      bio: DataTypes.TEXT,
      imageUrl: DataTypes.STRING,
      rating: DataTypes.FLOAT*/