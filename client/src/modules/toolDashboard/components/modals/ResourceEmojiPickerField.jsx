import { useState, useSyncExternalStore } from "react";
import EmojiPicker, { Theme } from "emoji-picker-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/** Follows the app's `.dark` class, not the operating system setting. */
const subscribeToTheme = (onChange) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};
const getIsDark = () => document.documentElement.classList.contains("dark");

const pickerStyle = {
  "--epr-bg-color": "var(--popover)",
  "--epr-category-label-bg-color": "var(--popover)",
  "--epr-text-color": "var(--muted-foreground)",
  "--epr-search-input-bg-color": "var(--muted)",
  "--epr-hover-bg-color": "var(--accent)",
  "--epr-focus-bg-color": "var(--accent)",
  "--epr-highlight-color": "var(--primary)",
  "--epr-picker-border-color": "transparent",
};

export default function ResourceEmojiPickerField({ form }) {
  const [isOpen, setIsOpen] = useState(false);
  const isDark = useSyncExternalStore(subscribeToTheme, getIsDark);

  return (
    <form.Field name="icon">
      {(field) => {
        const selectedEmoji = field.state.value || "🔗";

        return (
          <Field className="w-fit">
            <FieldLabel htmlFor="resource-icon">Icon</FieldLabel>

            <Popover open={isOpen} onOpenChange={setIsOpen}>
              {/* Base UI composes with `render`; `asChild` is the Radix API. */}
              <PopoverTrigger
                render={
                  <Button
                    id="resource-icon"
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={`Icon ${selectedEmoji}. Choose another emoji`}
                  />
                }
              >
                <span className="text-lg">{selectedEmoji}</span>
              </PopoverTrigger>

              {/* Stops the drawer treating emoji scrolling as a swipe. */}
              <PopoverContent align="start" className="w-auto p-0" data-base-ui-swipe-ignore>
                <EmojiPicker
                  theme={isDark ? Theme.DARK : Theme.LIGHT}
                  style={pickerStyle}
                  onEmojiClick={({ emoji }) => {
                    field.handleChange(emoji);
                    setIsOpen(false);
                  }}
                  width={300}
                  height={350}
                  lazyLoadEmojis
                />
              </PopoverContent>
            </Popover>
          </Field>
        );
      }}
    </form.Field>
  );
}
