import { RESOURCE_STATUS } from "../../../app/index.js";
import { Resource } from "../models/index.js";

/**
 * Escapes regular-expression special characters.
 *
 * This ensures that search input is interpreted as
 * literal text rather than executable regex syntax.
 */
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Creates a resource.
 *
 * The user ID must be supplied by the service layer,
 * based on the authenticated account.
 */
async function create(resourceData) {
    return Resource.create(resourceData);
}

/**
 * Retrieves one resource belonging to a specific user.
 */
async function findById(resourceId, userId) {
    return Resource.findOne({
        _id: resourceId,
        user: userId,
    });
}

/**
 * Retrieves resources belonging to a specific user.
 *
 * Supported filters:
 * - category
 * - favorite
 * - status
 * - tag
 * - search
 *
 * Defaults to active resources when no status is supplied,
 * preserving the former implementation's behavior.
 */
async function findAllByUser(
    userId,
    { category, favorite, status = RESOURCE_STATUS.ACTIVE, tag, search } = {},
) {
    const filter = {
        user: userId,
        status,
    };

    if (category) {
        filter.category = category;
    }

    if (favorite === true || favorite === "true") {
        filter.favorite = true;
    }

    if (tag) {
        filter.tags = { $in: [tag] };
    }

    if (search) {
        const searchRegex = new RegExp(escapeRegex(search), "i");

        filter.$or = [
            { title: searchRegex },
            { url: searchRegex },
            { notes: searchRegex },
            { tags: { $in: [searchRegex] } },
            { category: searchRegex },
            { subcategory: searchRegex },
        ];
    }

    return Resource.find(filter).sort({ createdAt: -1 });
}

/**
 * Updates a resource belonging to a specific user.
 *
 * resourceData must contain only fields that have
 * already been validated and approved for editing.
 */
async function updateById(resourceId, userId, resourceData) {
    return Resource.findOneAndUpdate(
        {
            _id: resourceId,
            user: userId,
        },
        {
            $set: resourceData,
        },
        {
            returnDocument: "after",
            runValidators: true,
        },
    );
}

/**
 * Deletes a resource belonging to a specific user.
 */
async function deleteById(resourceId, userId) {
    return Resource.findOneAndDelete({
        _id: resourceId,
        user: userId,
    });
}

/**
 * Toggles the favorite state atomically.
 *
 * An aggregation-pipeline update avoids the race condition
 * that can occur when reading the current value, toggling
 * it in application code, and saving it afterward.
 */
async function toggleFavorite(resourceId, userId) {
    return Resource.findOneAndUpdate(
        {
            _id: resourceId,
            user: userId,
        },
        [
            {
                $set: {
                    favorite: {
                        $not: [
                            {
                                $ifNull: ["$favorite", false],
                            },
                        ],
                    },
                    updatedAt: "$$NOW",
                },
            },
        ],
        {
            returnDocument: "after",
            updatePipeline: true,
        },
    );
}

/**
 * Increments the visit count and records the latest visit.
 *
 * $inc makes the counter update atomic.
 */
async function incrementVisit(resourceId, userId) {
    return Resource.findOneAndUpdate(
        {
            _id: resourceId,
            user: userId,
        },
        {
            $inc: {
                visitCount: 1,
            },
            $set: {
                lastVisited: new Date(),
            },
        },
        {
            returnDocument: "after",
        },
    );
}

/**
 * Archives a resource belonging to a specific user.
 */
async function archiveById(resourceId, userId) {
    return Resource.findOneAndUpdate(
        {
            _id: resourceId,
            user: userId,
        },
        {
            $set: {
                status: "archived",
            },
        },
        {
            returnDocument: "after",
            runValidators: true,
        },
    );
}

const resourceRepository = {
    create,
    findById,
    findAllByUser,
    updateById,
    deleteById,
    toggleFavorite,
    incrementVisit,
    archiveById,
};

export default resourceRepository;
