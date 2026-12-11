import { Router } from "express";

import { resourceController } from "../controllers/index.js";
import authenticate from "../../identity/middleware/authenticate.js";

const router = Router();

/**
 * Authentication
 *
 * All Resource endpoints require an authenticated user.
 */
router.use(authenticate);

/**
 * Resource collection
 */
router
    .route("/")
    .get(resourceController.getResources)
    .post(resourceController.createResource);

/**
 * Individual resource
 */
router
    .route("/:id")
    .get(resourceController.getResource)
    .put(resourceController.updateResource)
    .delete(resourceController.deleteResource);

/**
 * Resource actions
 */
router.patch("/:id/favorite", resourceController.toggleFavorite);
router.patch("/:id/visit", resourceController.incrementVisit);
router.patch("/:id/archive", resourceController.archiveResource);

export default router;
