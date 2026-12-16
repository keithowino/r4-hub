import mongoose from "mongoose";
import {
    isSingleEmoji,
    RESOURCE_CATEGORY_STATUS,
    RESOURCE_CATEGORY_STATUS_VALUES,
    RESOURCE_STATUS,
    RESOURCE_STATUS_VALUES,
} from "../../../app/index.js";

const { Schema, model, models } = mongoose;

const resourceSchema = new Schema(
    {
        url: {
            type: String,
            required: [true, "URL is required"],
            trim: true,
        },

        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [100, "Title cannot exceed 100 characters"],
        },

        /**
         * A resource icon must contain exactly one emoji grapheme.
         *
         * Grapheme validation supports compound emoji sequences
         * that may contain multiple UTF-16 code units.
         */
        icon: {
            type: String,
            default: "🔗",
            validate: {
                validator: isSingleEmoji,
                message: "Icon must be a single emoji.",
            },
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            enum: RESOURCE_CATEGORY_STATUS_VALUES,
            default: RESOURCE_CATEGORY_STATUS.OTHER,
        },

        subcategory: {
            type: String,
            trim: true,
            default: "",
        },

        tags: {
            type: [String],
            default: [],
        },

        notes: {
            type: String,
            trim: true,
            default: "",
            maxlength: [500, "Notes cannot exceed 500 characters"],
        },

        favicon: {
            type: String,
            default: "",
        },

        favorite: {
            type: Boolean,
            default: false,
        },

        visitCount: {
            type: Number,
            default: 0,
        },

        lastVisited: {
            type: Date,
            default: null,
        },

        status: {
            type: String,
            enum: RESOURCE_STATUS_VALUES,
            default: RESOURCE_STATUS.ACTIVE,
        },

        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    },
);

/**
 * Resource indexes.
 *
 * These indexes preserve the former model's query
 * optimization strategy.
 */
resourceSchema.index({ user: 1, category: 1 });
resourceSchema.index({ user: 1, favorite: 1 });
resourceSchema.index({ user: 1, tags: 1 });

/**
 * Reuse an existing registered model when available.
 *
 * This prevents OverwriteModelError when the module
 * is imported more than once.
 */
const Resource = models.Resource || model("Resource", resourceSchema);

export default Resource;
