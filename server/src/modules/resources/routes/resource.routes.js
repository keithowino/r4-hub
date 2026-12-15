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
 * Resource metadata
 * 
 * One additional security consideration: this implementation 
 * protects against private-address access through DNS 
 * validation and connection pinning. For production deployment, 
 * also i should consider outbound network restrictions at the 
 * hosting or infrastructure level as a second security boundary.
 */
router.post("/metadata", resourceController.getResourceMetadata);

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
