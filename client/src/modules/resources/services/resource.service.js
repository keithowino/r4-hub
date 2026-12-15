import { request } from "@/platform/api";

/**
 * Extracts the data payload from the standard API response envelope.
 *
 * Expected success response:
 * {
 *     success: true,
 *     message: "...",
 *     data: {...},
 *     meta: {...}
 * }
 *
 * The request service already returns response.data, so this helper
 * works directly with the response envelope.
 */
const getResponseData = (payload, operation) => {
    if (payload?.success !== true || !("data" in payload)) {
        throw new Error(
            `Invalid API response received while attempting to ${operation}.`,
        );
    }

    return payload.data;
};

class ResourceService {
    /**
     * Retrieve resources belonging to the authenticated user.
     *
     * @param {Object} filters - Optional query filters.
     * @returns {Promise<Array>}
     */
    async getResources(filters = {}) {
        /**
         * --------------------------------------------------
         * Remove empty or undefined query parameters.
         * --------------------------------------------------
         *
         * Object.entries() converts an object's enumerable
         * properties into an array of key-value pairs.
         *
         * const filters = {search: "", category: "Backend", favorite: true};
         * const entries = Object.entries(filters);
         * console.log(entries);
         *
         * Result: [["search", ""], ["category", "Backend"], ["favorite", true]]
         *
         * --------------------------------------------------
         *
         * .filter() creates a new array containing only the
         * elements that satisfy a condition
         *
         * ([, value]) => ...: This is called array destructuring.
         *
         * Remember that each entry is an array: ["category", "Backend"]
         * We could access its elements using: (entry) => entry[1] !== ""
         * But destructuring makes it more readable: ([key, value]) => ...
         * Here, we use: ([, value]) => ...
         *
         * The comma before value means: - Ignore the first element (key).
         *
         * --------------------------------------------------
         *
         * Object.fromEntries()
         *
         * After filtering, we have an array of key-value pairs.
         * However, Axios expects an object for its params configuration.
         * This is where Object.fromEntries() comes in.
         * It converts an array of key-value pairs back into an object.
         */
        const params = Object.fromEntries(
            Object.entries(filters).filter(
                ([, value]) =>
                    value !== undefined && value !== null && value !== "",
            ),
        );

        const response = await request.get("/resources", {
            params,
        });

        const resources = getResponseData(response, "retrieve resources");

        if (!Array.isArray(resources)) {
            throw new Error(
                "Invalid resources response received from the API.",
            );
        }

        return resources;
    }

    /**
     * Retrieve metadata from a source URL.
     *
     * This endpoint retrieves website metadata without creating
     * a Resource in the user's collection.
     *
     * @param {string} url - Source URL.
     * @returns {Promise<Object>}
     */
    async getResourceMetadata(url) {
        const response = await request.post("/resources/metadata", {
            url,
        });

        return getResponseData(response, "retrieve resource metadata");
    }

    /**
     * Retrieve one resource by its ID.
     *
     * @param {string} resourceId
     * @returns {Promise<Object>}
     */
    async getResource(resourceId) {
        const response = await request.get(`/resources/${resourceId}`);

        return getResponseData(response, "retrieve resource");
    }

    /**
     * Create a new resource.
     *
     * @param {Object} resourceData
     * @returns {Promise<Object>}
     */
    async createResource(resourceData) {
        const response = await request.post("/resources", resourceData);

        return getResponseData(response, "create resource");
    }

    /**
     * Update an existing resource.
     *
     * @param {string} resourceId
     * @param {Object} resourceData
     * @returns {Promise<Object>}
     */
    async updateResource(resourceId, resourceData) {
        const response = await request.put(
            `/resources/${resourceId}`,
            resourceData,
        );

        return getResponseData(response, "update resource");
    }

    /**
     * Delete a resource.
     *
     * @param {string} resourceId
     * @returns {Promise<Object>}
     */
    async deleteResource(resourceId) {
        const response = await request.delete(`/resources/${resourceId}`);

        return getResponseData(response, "delete resource");
    }

    /**
     * Toggle a resource's favorite status.
     *
     * @param {string} resourceId
     * @returns {Promise<Object>}
     */
    async toggleFavorite(resourceId) {
        const response = await request.patch(
            `/resources/${resourceId}/favorite`,
        );

        return getResponseData(response, "update resource favorite status");
    }

    /**
     * Record a resource visit.
     *
     * @param {string} resourceId
     * @returns {Promise<Object>}
     */
    async incrementVisit(resourceId) {
        const response = await request.patch(`/resources/${resourceId}/visit`);

        return getResponseData(response, "record resource visit");
    }

    /**
     * Archive a resource.
     *
     * @param {string} resourceId
     * @returns {Promise<Object>}
     */
    async archiveResource(resourceId) {
        const response = await request.patch(
            `/resources/${resourceId}/archive`,
        );

        return getResponseData(response, "archive resource");
    }
}

const resourceService = new ResourceService();

export default resourceService;
