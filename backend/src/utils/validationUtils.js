import { Op } from "sequelize"
import { ApiError } from "./ApiError.js"
import { ArtistAlbum } from "../models/index.js"

export const validateExistence = async (Model, ids, errorMessage = "One or more items do not exist") => {
    if (!ids || ids.length === 0) return;
    const uniqueIds = [...new Set(ids)];
    const count = await Model.count({
        where: {
            id: {
                [Op.in]: uniqueIds
            }
        }
    });
    if (count !== uniqueIds.length) {
        throw new ApiError(errorMessage, 400);
    }
};

