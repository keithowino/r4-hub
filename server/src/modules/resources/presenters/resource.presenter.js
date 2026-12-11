import { getId } from "../../../app/index.js";

class ResourcePresenter {
    present(resource) {
        if (!resource) {
            return null;
        }

        return {
            id: getId(resource),

            title: resource.title,
            url: resource.url,

            category: resource.category,
            subcategory: resource.subcategory,

            tags: resource.tags,
            notes: resource.notes,

            icon: resource.icon,
            favicon: resource.favicon,

            favorite: resource.favorite,

            visitCount: resource.visitCount,
            lastVisited: resource.lastVisited,

            status: resource.status,

            createdAt: resource.createdAt,
            updatedAt: resource.updatedAt,
        };
    }

    presentMany(resources) {
        return resources.map((resource) => this.present(resource));
    }
}

export default new ResourcePresenter();
