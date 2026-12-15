import {
    asyncHandler,
    HTTP_STATUS,
    success,
    validateRequest,
} from "../../../app/index.js";

import {
    createResourceRequestSchema,
    updateResourceRequestSchema,
    resourceIdParamsSchema,
    getResourcesQuerySchema,
    getResourceMetadataRequestSchema,
} from "../validators/index.js";

import { resourceMetadataService, resourceService } from "../services/index.js";

class ResourceController {
    /**
     * GET /api/resources
     * Retrieve all resources belonging to the authenticated user.
     */
    getResources = asyncHandler(async (req, res) => {
        const { query } = validateRequest(
            {
                query: getResourcesQuerySchema,
            },
            req,
        );

        const resources = await resourceService.getResources(
            req.user._id,
            query,
        );

        return success(
            res,
            resources,
            "Resources retrieved successfully.",
            HTTP_STATUS.OK,
            { count: resources.length },
        );
    });

    /**
     * GET /api/resources/:id
     * Retrieve one resource.
     */
    getResource = asyncHandler(async (req, res) => {
        const { params } = validateRequest(
            {
                params: resourceIdParamsSchema,
            },
            req,
        );

        const resource = await resourceService.getResource(
            params.id,
            req.user._id,
        );

        return success(res, resource, "Resource retrieved successfully.");
    });

    /**
     * POST /api/resources/metadata
     * Retrieve metadata from a source URL without creating a resource.
     */
    getResourceMetadata = asyncHandler(async (req, res) => {
        const { body } = validateRequest(
            {
                body: getResourceMetadataRequestSchema,
            },
            req,
        );

        const metadata = await resourceMetadataService.getMetadata(body.url);

        return success(
            res,
            metadata,
            "Resource metadata retrieved successfully.",
            HTTP_STATUS.OK,
        );
    });

    /**
     * POST /api/resources
     * Create a resource.
     */
    createResource = asyncHandler(async (req, res) => {
        const { body } = validateRequest(
            {
                body: createResourceRequestSchema,
            },
            req,
        );

        const resource = await resourceService.createResource(
            req.user._id,
            body,
        );

        return success(
            res,
            resource,
            "Resource created successfully.",
            HTTP_STATUS.CREATED,
        );
    });

    /**
     * PUT /api/resources/:id
     * Update a resource.
     */
    updateResource = asyncHandler(async (req, res) => {
        const { params, body } = validateRequest(
            {
                params: resourceIdParamsSchema,
                body: updateResourceRequestSchema,
            },
            req,
        );

        const resource = await resourceService.updateResource(
            params.id,
            req.user._id,
            body,
        );

        return success(res, resource, "Resource updated successfully.");
    });

    /**
     * DELETE /api/resources/:id
     * Permanently delete a resource.
     */
    deleteResource = asyncHandler(async (req, res) => {
        const { params } = validateRequest(
            {
                params: resourceIdParamsSchema,
            },
            req,
        );

        const result = await resourceService.deleteResource(
            params.id,
            req.user._id,
        );

        return success(res, result, "Resource deleted successfully.");
    });

    /**
     * PATCH /api/resources/:id/favorite
     * Toggle a resource's favorite state.
     */
    toggleFavorite = asyncHandler(async (req, res) => {
        const { params } = validateRequest(
            {
                params: resourceIdParamsSchema,
            },
            req,
        );

        const resource = await resourceService.toggleFavorite(
            params.id,
            req.user._id,
        );

        return success(
            res,
            resource,
            "Resource favorite status updated successfully.",
        );
    });

    /**
     * PATCH /api/resources/:id/visit
     * Increment a resource's visit count.
     */
    incrementVisit = asyncHandler(async (req, res) => {
        const { params } = validateRequest(
            {
                params: resourceIdParamsSchema,
            },
            req,
        );

        const resource = await resourceService.incrementVisit(
            params.id,
            req.user._id,
        );

        return success(res, resource, "Resource visit recorded successfully.");
    });

    /**
     * PATCH /api/resources/:id/archive
     * Archive a resource.
     */
    archiveResource = asyncHandler(async (req, res) => {
        const { params } = validateRequest(
            {
                params: resourceIdParamsSchema,
            },
            req,
        );

        const resource = await resourceService.archiveResource(
            params.id,
            req.user._id,
        );

        return success(res, resource, "Resource archived successfully.");
    });
}

export default new ResourceController();
