import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field.jsx";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Loader2 } from "lucide-react";

// as: Component = Input,
export default function ResourceTextField({
  as: Component = InputGroupInput,
  autoComplete = "off",
  className,
  fieldName,
  form,
  icon: Icon,
  label,
  placeholder,
  required = false,
  description = false,
  type = "text",
  minLength,
  maxLength,
  listeners,
  loader = false,
  ...inputProps
}) {
  return (
    <form.Field
      name={fieldName}
      listeners={listeners}
      children={(field) => {
        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

        return (
          <Field data-invalid={isInvalid} className={className}>
            <FieldLabel htmlFor={`resource-${field.name}`}>
              {label}{" "}
              {required && (
                <Tooltip>
                  <TooltipTrigger render={<span className="text-destructive">*</span>} />
                  <TooltipContent>
                    <p>Required input</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </FieldLabel>

            <InputGroup>
              {Icon && (
                <InputGroupAddon>
                  <Icon />
                </InputGroupAddon>
              )}
              <Component
                id={`resource-${field.name}`}
                name={field.name}
                value={field.state.value}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                required={required}
                minLength={minLength}
                maxLength={maxLength}
                onBlur={field.handleBlur}
                /** Research what eventOrValue is */
                onChange={(eventOrValue) => {
                  const nextValue =
                    eventOrValue && typeof eventOrValue === "object" && "target" in eventOrValue
                      ? eventOrValue.target.value
                      : (eventOrValue ?? "");

                  field.handleChange(nextValue);
                }}
                aria-invalid={isInvalid}
                {...inputProps}
              />
              {loader && (
                <InputGroupAddon align="inline-end">
                  <Loader2 size={18} className="animate-spin text-blue-400" />
                </InputGroupAddon>
              )}
            </InputGroup>
            {description && (
              <FieldDescription id="title-auto-fetch-hint" aria-live="polite">
                {description}
              </FieldDescription>
            )}

            {isInvalid && (
              <FieldError id={`${field.name}-error`} errors={field.state.meta.errors} />
            )}
          </Field>
        );
      }}
    />
  );
}
