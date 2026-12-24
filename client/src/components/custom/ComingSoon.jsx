import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.jsx";
import { cn } from "@/lib/utils";

/**
 * Wraps something that isn't available yet. The span takes the hover, so
 * it still works when the child is a disabled button (disabled buttons
 * swallow pointer events).
 */
const ComingSoon = ({ children, side = "right", className }) => (
  <Tooltip>
    <TooltipTrigger render={<span className={cn("block", className)}>{children}</span>} />
    <TooltipContent side={side}>This feature is currently unavailable</TooltipContent>
  </Tooltip>
);

export default ComingSoon;
