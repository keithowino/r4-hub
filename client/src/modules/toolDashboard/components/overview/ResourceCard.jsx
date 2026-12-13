import { RIcon } from "@/components/custom/Icons";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import {
    trackFavoriteToggle,
    trackResourceDeleted,
    trackResourceVisit,
} from "@/lib/services/analyticsService.js";
import { motion, useReducedMotion } from "framer-motion";
import {
    Star,
    ExternalLink,
    Copy,
    Trash2,
    Eye,
    Edit2,
    Archive,
} from "lucide-react";
import { toast } from "react-toastify";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

/**
 * Category accents. Class names are written in full so Tailwind can find them.
 * chip: badges and tags. edge: card border on hover.
 */
const accent = {
    purple: {
        chip: "border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-300",
        edge: "hover:border-purple-500/50",
    },
    blue: {
        chip: "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
        edge: "hover:border-blue-500/50",
    },
    pink: {
        chip: "border-pink-500/25 bg-pink-500/10 text-pink-700 dark:text-pink-300",
        edge: "hover:border-pink-500/50",
    },
    green: {
        chip: "border-green-500/25 bg-green-500/10 text-green-700 dark:text-green-300",
        edge: "hover:border-green-500/50",
    },
    amber: {
        chip: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
        edge: "hover:border-amber-500/50",
    },
    red: {
        chip: "border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300",
        edge: "hover:border-red-500/50",
    },
    teal: {
        chip: "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300",
        edge: "hover:border-teal-500/50",
    },
    indigo: {
        chip: "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
        edge: "hover:border-indigo-500/50",
    },
    orange: {
        chip: "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300",
        edge: "hover:border-orange-500/50",
    },
    emerald: {
        chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
        edge: "hover:border-emerald-500/50",
    },
    slate: {
        chip: "border-slate-500/25 bg-slate-500/10 text-slate-700 dark:text-slate-300",
        edge: "hover:border-slate-500/50",
    },
};

const CATEGORY_ACCENTS = {
    LLM: accent.purple,
    "AI Tools": accent.blue,
    "AI Agent": accent.pink,
    Backend: accent.green,
    Hosting: accent.blue,
    Frontend: accent.amber,
    Database: accent.red,
    Cloud: accent.teal,
    "Dev Platforms": accent.indigo,
    "Code Tools": accent.orange,
    Learning: accent.orange,
    Productivity: accent.emerald,
    Other: accent.slate,
};

const getAccent = (category) => CATEGORY_ACCENTS[category] ?? accent.slate;

const copyUrl = async (url) => {
    try {
        await navigator.clipboard.writeText(url);
        toast.success("URL copied!");
    } catch {
        toast.error("Couldn't copy the URL");
    }
};

const useResourceHandlers = ({ resource, onFavorite, onDelete, onVisit }) => ({
    visit: () => {
        trackResourceVisit(resource.title, resource.category);
        onVisit?.(resource.id);
        window.open(resource.url, "_blank", "noopener,noreferrer");
    },
    favorite: () => {
        trackFavoriteToggle(resource.category, !resource.favorite);
        onFavorite?.(resource.id);
    },
    remove: () => {
        trackResourceDeleted(resource.category);
        onDelete?.(resource.id);
    },
});

const IconAction = ({ label, onClick, children, className }) => (
    <Tooltip>
        <TooltipTrigger
            render={
                <Button
                    type="button"
                    variant="ghost"
                    // size="icon-sm"
                    size="icon"
                    aria-label={label}
                    onClick={onClick}
                    className={cn("text-muted-foreground", className)}
                >
                    {children}
                </Button>
            }
        />
        <TooltipContent>
            <p>{label}</p>
        </TooltipContent>
    </Tooltip>
);

const FavoriteButton = ({ active, onClick }) => (
    <IconAction
        label={active ? "Remove from favorites" : "Add to favorites"}
        onClick={onClick}
    >
        <Star
            size={14}
            aria-hidden="true"
            className={
                active
                    ? "fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400"
                    : "fill-none"
            }
        />
    </IconAction>
);

/** First click arms the button, second click deletes */
const DeleteButton = ({ onConfirm }) => {
    const [armed, setArmed] = useState(false);

    useEffect(() => {
        if (!armed) return;
        const timer = setTimeout(() => setArmed(false), 3000);
        return () => clearTimeout(timer);
    }, [armed]);

    if (armed) {
        return (
            <Button
                type="button"
                variant="destructive"
                size="sm"
                autoFocus
                onBlur={() => setArmed(false)}
                onClick={onConfirm}
            >
                Confirm
            </Button>
        );
    }

    return (
        <IconAction
            label="Delete"
            onClick={() => setArmed(true)}
            className="hover:bg-destructive/10 hover:text-destructive"
        >
            <Trash2 size={14} aria-hidden="true" />
        </IconAction>
    );
};

/**
 * Always visible on touch screens. With a mouse, revealed on hover or
 * keyboard focus.
 */
const revealOnHover =
    "transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100";

const Actions = ({ resource, handlers, onEdit, onArchive, className }) => (
    <div
        className={cn(
            "flex shrink-0 items-center justify-end gap-0.5",
            revealOnHover,
            className,
        )}
    >
        <IconAction label="Open" onClick={handlers.visit}>
            <ExternalLink size={14} aria-hidden="true" />
        </IconAction>
        <IconAction label="Copy URL" onClick={() => copyUrl(resource.url)}>
            <Copy size={14} aria-hidden="true" />
        </IconAction>
        {onEdit && (
            <IconAction label="Edit" onClick={() => onEdit(resource)}>
                <Edit2 size={14} aria-hidden="true" />
            </IconAction>
        )}
        {onArchive && (
            <IconAction label="Archive" onClick={() => onArchive(resource.id)}>
                <Archive size={14} aria-hidden="true" />
            </IconAction>
        )}
        <DeleteButton onConfirm={handlers.remove} />
    </div>
);

const Title = ({ title }) => (
    <Heading
        level={5}
        wrapText={false}
        className="my-0! min-w-0 truncate text-sm sm:text-base"
        title={title}
    >
        {title}
    </Heading>
);

const Chip = ({ className, children }) => (
    <span
        className={cn(
            "inline-block max-w-32 shrink-0 truncate rounded-full border px-2 py-0.5 text-[10px]",
            className,
        )}
    >
        {children}
    </span>
);

const Tags = ({ tags, chip, className }) => {
    if (!Array.isArray(tags) || tags.length === 0) return null;

    return (
        <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
            {tags.slice(0, 3).map((tag) => (
                <Chip key={tag} className={cn("rounded-sm", chip)}>
                    {tag}
                </Chip>
            ))}
        </div>
    );
};

const VisitCount = ({ count = 0, className }) => (
    <div
        className={cn(
            "flex shrink-0 items-center gap-1 text-muted-foreground",
            className,
        )}
    >
        <Eye size={12} aria-hidden="true" />
        <span className="text-[10px]">
            {count}
            <span className="sr-only"> visits</span>
        </span>
    </div>
);

const cardBase =
    "group w-full min-w-0 border border-border bg-card text-card-foreground shadow-sm transition-[border-color,box-shadow] hover:shadow-lg";

const GridCard = ({ resource, handlers, onEdit, onArchive, motionProps }) => {
    const { chip, edge } = getAccent(resource.category);

    return (
        <motion.article
            {...motionProps}
            className={cn(cardBase, edge, "flex flex-col rounded-2xl p-4")}
        >
            <div className="mb-3 flex items-start justify-between gap-2">
                <RIcon resource={resource} />
                <FavoriteButton
                    active={resource.favorite}
                    onClick={handlers.favorite}
                />
            </div>

            <Title title={resource.title} />
            <div className="mt-1.5 mb-3">
                <Chip className={chip}>{resource.category}</Chip>
            </div>

            {resource.notes && (
                <Text size="text-xs" className="mb-3 line-clamp-2">
                    {resource.notes}
                </Text>
            )}

            <Tags tags={resource.tags} chip={chip} className="mb-3" />

            <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2">
                <VisitCount count={resource.visitCount} />
                <Actions
                    resource={resource}
                    handlers={handlers}
                    onEdit={onEdit}
                    onArchive={onArchive}
                />
            </div>
        </motion.article>
    );
};

const ListCard = ({ resource, handlers, onEdit, onArchive, motionProps }) => {
    const { chip, edge } = getAccent(resource.category);

    return (
        <motion.article
            {...motionProps}
            className={cn(
                cardBase,
                edge,
                "flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl px-4 py-3 sm:flex-nowrap",
            )}
        >
            <RIcon resource={resource} />

            <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center gap-2">
                    <Title title={resource.title} />
                    <Chip className={chip}>{resource.category}</Chip>
                </div>
                <Text size="text-xs" className="truncate">
                    {resource.url}
                </Text>
            </div>

            <Tags
                tags={resource.tags}
                chip={chip}
                className="hidden shrink-0 xl:flex"
            />
            <VisitCount
                count={resource.visitCount}
                className="hidden sm:flex"
            />

            {/* Wraps onto its own row on narrow screens */}
            <div className="flex w-full items-center justify-end gap-0.5 sm:w-auto">
                <FavoriteButton
                    active={resource.favorite}
                    onClick={handlers.favorite}
                />
                <Actions
                    resource={resource}
                    handlers={handlers}
                    onEdit={onEdit}
                    onArchive={onArchive}
                />
            </div>
        </motion.article>
    );
};

const ResourceCard = ({
    resource,
    onFavorite,
    onDelete,
    onVisit,
    onEdit,
    onArchive,
    viewMode = "grid",
}) => {
    const reduceMotion = useReducedMotion();
    const handlers = useResourceHandlers({
        resource,
        onFavorite,
        onDelete,
        onVisit,
    });
    const isList = viewMode === "list";

    const motionProps = reduceMotion
        ? {}
        : {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              whileHover: isList ? { x: 3 } : { y: -3 },
              transition: { duration: 0.15 },
          };

    const Card = isList ? ListCard : GridCard;

    return (
        <Card
            resource={resource}
            handlers={handlers}
            onEdit={onEdit}
            onArchive={onArchive}
            motionProps={motionProps}
        />
    );
};

export default ResourceCard;
