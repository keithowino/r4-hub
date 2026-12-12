import { useCommon } from "@/platform";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn } from "@/lib/utils";

export const RIcon = ({ resource }) => {
    const { getCatColor } = useCommon();

    return (
        <Avatar className="after:border-none">
            <AvatarImage
                src={resource.favicon}
                alt="R4 Hub Resource"
                className="rounded-none"
            />
            <AvatarFallback className="rounded-none">
                {resource.icon ? (
                    <span className="text-xl">{resource.icon}</span>
                ) : (
                    <span
                        className={cn(
                            "text-base font-bold",
                            `bg-linear-to-r ${getCatColor(resource.category)} bg-clip-text text-transparent`,
                        )}
                    >
                        {resource.title?.slice(0, 2).toUpperCase() || "??"}
                    </span>
                )}
            </AvatarFallback>
        </Avatar>
    );
};
