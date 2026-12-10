import { cn } from "@/lib/utils";
import { useIdentity, useTheme } from "@/platform";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import platformData from "@/platform/data.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const { THEME_OPTIONS } = platformData;

const ICONS = { light: Sun, dark: Moon, system: Monitor };

const CYCLE = THEME_OPTIONS.map((option) => option.value);
const OPTION_BY_VALUE = Object.fromEntries(
    THEME_OPTIONS.map((option) => [option.value, option]),
);

const getNextTheme = (currentTheme) => {
    const index = CYCLE.indexOf(currentTheme);
    /** Unknown theme → start at the beginning rather than crash. */
    return CYCLE[(index + 1) % CYCLE.length] ?? CYCLE[0];
};

const ThemeToggler = ({ className }) => {
    const { theme } = useTheme();
    const { preferences, updatePreferences } = useIdentity();

    const activeTheme = preferences?.appearance?.theme ?? theme;
    const Icon = ICONS[theme] ?? Monitor;

    const nextTheme = getNextTheme(activeTheme);
    const nextLabel = `Switch to ${OPTION_BY_VALUE[nextTheme]?.label.toLowerCase() ?? "next"} theme`;

    const handleThemeChange = async () => {
        try {
            await updatePreferences({
                appearance: {
                    theme: nextTheme,
                },
            });
        } catch (error) {
            console.error("Failed to update theme preference:", error);
        }
    };

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "rounded-full size-8 shrink-0 border border-border bg-muted/60",
                            className,
                        )}
                        onClick={handleThemeChange}
                        aria-label={nextLabel}
                    >
                        <Icon />
                    </Button>
                }
            />
            <TooltipContent>
                <p>{nextLabel}</p>
            </TooltipContent>
        </Tooltip>
    );
};

export default ThemeToggler;
