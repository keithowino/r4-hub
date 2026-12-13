import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus, Star } from "lucide-react";
import { useCommon } from "@/platform/index.js";
import { RIcon } from "@/components/custom/Icons";
import Heading from "@/components/ui/typography/Heading";
import { FeatureGrid } from "@/components/ui/custom/layouts";
import { Text } from "@/components/ui/typography/Text";
import { cn } from "@/lib/utils";

/** Shared by the resource tiles and the "Add New" tile */
const tileBase =
    "group min-w-0 rounded-xl p-4 outline-none transition-[color,background-color,border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-ring";

const QuickAccess = ({ resources = [], onVisit }) => {
    const { setIsAddResModalOpen } = useCommon();

    const reduceMotion = useReducedMotion();
    const hover = reduceMotion ? undefined : { y: -2, scale: 1.02 };

    const favorites = resources
        .filter((resource) => resource.favorite)
        .slice(0, 5);

    return (
        <section className="mb-8">
            <Heading level={5}>Quick Access</Heading>
            <FeatureGrid columns={5} className="gap-3!">
                {favorites.map((resource) => {
                    const id = resource.id;

                    return (
                        <motion.a
                            key={id}
                            href={resource.url}
                            target="_blank"
                            /** rel="noopener noreferrer" protects links that open in a new tab:
                             *
                             * noopener stops the opened page from using window.opener to control
                             * or redirect the dashboard.
                             * noreferrer stops the browser from sending your page's URL in the
                             * Referer header. It also implies noopener.
                             *
                             * Modern browsers already apply noopener to target="_blank" links,
                             * but keeping both is still good practice.
                             */
                            rel="noopener noreferrer"
                            onClick={() => onVisit?.(id)}
                            whileHover={hover}
                            className={cn(
                                tileBase,
                                "glass hover:border-primary/40 hover:bg-foreground/10 hover:glow",
                            )}
                        >
                            <div className="mb-2 flex items-center justify-between">
                                <RIcon resource={resource} />
                                <Star
                                    size={14}
                                    aria-hidden="true"
                                    className="fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400"
                                />
                            </div>
                            <Heading
                                level={5}
                                wrapText={false}
                                className="my-0! truncate transition-colors group-hover:text-primary"
                                title={resource.title}
                            >
                                {resource.title}
                            </Heading>
                            <Text className="truncate">
                                {resource.category}
                            </Text>
                        </motion.a>
                    );
                })}
                <motion.button
                    type="button"
                    whileHover={hover}
                    onClick={() => setIsAddResModalOpen((prev) => !prev)}
                    className={cn(
                        tileBase,
                        "flex min-h-28 flex-col items-center justify-center gap-2 border-2 border-dashed border-foreground/15 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-primary",
                    )}
                >
                    <Plus size={24} aria-hidden="true" />
                    <span className="text-xs">Add New</span>
                </motion.button>
            </FeatureGrid>
        </section>
    );
};

export default QuickAccess;
