/**
 * Resource categories.
 *
 * Preserved from the former Resource model to maintain
 * compatibility with existing resource records.
 */
export const RESOURCE_CATEGORY_STATUS = Object.freeze({
    LLM: "LLM",
    AI_TOOLS: "AI Tools",
    BACKEND: "Backend",
    HOSTING: "Hosting",
    FRONTEND: "Frontend",
    DATABASE: "Database",
    CLOUD: "Cloud",
    CODE_TOOLS: "Code Tools",
    DEV_PLATFORMS: "Dev Platforms",
    LEARNING: "Learning",
    PRODUCTIVITY: "Productivity",
    OTHER: "Other",
});

export const RESOURCE_CATEGORY_STATUS_VALUES = Object.values(
    RESOURCE_CATEGORY_STATUS,
);

/**
 * Resource lifecycle statuses.
 */
export const RESOURCE_STATUS = Object.freeze({
    ACTIVE: "active",
    ARCHIVED: "archived",
});

export const RESOURCE_STATUS_VALUES = Object.values(RESOURCE_STATUS);
