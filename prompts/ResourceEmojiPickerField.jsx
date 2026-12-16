import { useState } from "react";
import EmojiPicker from "emoji-picker-react";

import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

export default function ResourceEmojiPickerField({
    className = "w-fit",
    form,
    label = "Icon",
    required = false,
    description = "Choose an emoji to represent this resource.",
}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <form.Field
            name="icon"
            children={(field) => {
                const selectedEmoji = field.state.value || "🔗";
                const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid} className={className}>
                    <FieldLabel htmlFor={`resource-${field.name}`}>
                      {label}{" "}
                      {required && (
                        <span className="text-destructive" title="Required input">
                          *
                        </span>
                      )}
                    </FieldLabel>

                    <Popover open={isOpen} onOpenChange={setIsOpen}>
                      {/* <PopoverTrigger asChild>
                                <Button
                                    id="resource-icon"
                                    type="button"
                                    variant="outline"
                                    aria-label={`Selected resource icon: ${selectedEmoji}. Choose another emoji`}
                                    className="h-11 w-full justify-start gap-3"
                                >
                                    <span className="text-xl">
                                        {selectedEmoji}
                                    </span>

                                    <span className="text-muted-foreground">
                                        Choose an emoji
                                    </span>
                                </Button>
                            </PopoverTrigger> */}
                      <PopoverTrigger
                        render={
                          <Button
                            id="resource-icon"
                            type="button"
                            variant="outline"
                            aria-label={`Selected resource icon: ${selectedEmoji}. Choose another emoji`}
                            className="h-11 w-full justify-start gap-3"
                          >
                            <span className="text-xl">{selectedEmoji}</span>

                            <span className="text-muted-foreground">Choose an emoji</span>
                          </Button>
                        }
                      />

                      <PopoverContent align="start" className="w-auto p-0">
                        <EmojiPicker
                          onEmojiClick={(emojiData) => {
                            field.handleChange(emojiData.emoji);
                            setIsOpen(false);
                          }}
                          width={320}
                          height={350}
                          lazyLoadEmojis
                        />
                      </PopoverContent>
                    </Popover>

                    {description && (
                      <FieldDescription id="title-auto-fetch-hint" aria-live="polite">
                        {description}
                      </FieldDescription>
                    )}
                  </Field>
                );
            }}
        />
    );
}
