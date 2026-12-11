import {
    AppError,
    ErrorCodes,
    HTTP_STATUS,
} from "../../../app/index.js";

import { resourceRepository } from "../repositories/index.js";
import { resourcePresenter } from "../presenters/index.js";

class ResourceService {
    /**
     * Retrieve all resources belonging to a user.
     */
    async getResources(userId, filters = {}) {
        const resources = await resourceRepository.findAllByUser(
            userId,
            filters,
        );

        return resourcePresenter.presentMany(resources);
    }

    /**
     * Retrieve one resource belonging to a user.
     */
    async getResource(resourceId, userId) {
        const resource = await resourceRepository.findById(resourceId, userId);

        if (!resource) {
            throw this.resourceNotFoundError();
        }

        return resourcePresenter.present(resource);
    }

    /**
     * Create a resource for a user.
     */
    async createResource(userId, resourceData) {
        const { title, url, category, subcategory, tags, notes, icon } =
            resourceData;

        const favicon = `${new URL(url).origin}/favicon.ico`;

        const resource = await resourceRepository.create({
            title,
            url,
            category,
            subcategory,
            tags,
            notes,
            icon,
            favicon,
            user: userId,
        });

        return resourcePresenter.present(resource);
    }

    /**
     * Update the editable fields of a user's resource.
     */
    async updateResource(resourceId, userId, resourceData) {
        const allowedFields = [
            "title",
            "url",
            "category",
            "subcategory",
            "tags",
            "notes",
            "icon",
        ];

        const updates = Object.fromEntries(
            Object.entries(resourceData).filter(
                ([key, value]) =>
                    allowedFields.includes(key) && value !== undefined,
            ),
        );

        if (Object.hasOwn(updates, "url")) {
            updates.favicon = `${new URL(updates.url).origin}/favicon.ico`;
        }

        const resource = await resourceRepository.updateById(
            resourceId,
            userId,
            updates,
        );

        if (!resource) {
            throw this.resourceNotFoundError();
        }

        return resourcePresenter.present(resource);
    }

    /**
     * Permanently delete a user's resource.
     */
    async deleteResource(resourceId, userId) {
        const resource = await resourceRepository.deleteById(
            resourceId,
            userId,
        );

        if (!resource) {
            throw this.resourceNotFoundError();
        }

        return {};
    }

    /**
     * Toggle the favorite state of a user's resource.
     */
    async toggleFavorite(resourceId, userId) {
        const resource = await resourceRepository.toggleFavorite(
            resourceId,
            userId,
        );

        if (!resource) {
            throw this.resourceNotFoundError();
        }

        return resourcePresenter.present(resource);
    }

    /**
     * Increment the visit count of a user's resource.
     */
    async incrementVisit(resourceId, userId) {
        const resource = await resourceRepository.incrementVisit(
            resourceId,
            userId,
        );

        if (!resource) {
            throw this.resourceNotFoundError();
        }

        return resourcePresenter.present(resource);
    }

    /**
     * Archive a user's resource.
     */
    async archiveResource(resourceId, userId) {
        const resource = await resourceRepository.archiveById(
            resourceId,
            userId,
        );

        if (!resource) {
            throw this.resourceNotFoundError();
        }

        return resourcePresenter.present(resource);
    }

    /**
     * Create a consistent not-found application error.
     */
    resourceNotFoundError() {
        return new AppError(
            "Resource not found.",
            HTTP_STATUS.NOT_FOUND,
            ErrorCodes.NOT_FOUND,
        );
    }
}

export default new ResourceService();
