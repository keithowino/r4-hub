import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field.jsx";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Loader2 } from "lucide-react";

export default function ResourceTextField({
  multiline = false,
  autoComplete = "off",
  className,
  fieldName,
  form,
  icon: Icon,
  label,
  required = false,
  description,
  type = "text",
  listeners,
  loader = false,
  ...inputProps
}) {
  const Control = multiline ? InputGroupTextarea : InputGroupInput;

  return (
    <form.Field name={fieldName} listeners={listeners}>
      {(field) => {
        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
        const id = `resource-${field.name}`;
        const describedBy =
          [description && `${id}-description`, isInvalid && `${id}-error`]
            .filter(Boolean)
            .join(" ") || undefined;

        return (
          <Field data-invalid={isInvalid} className={className}>
            <FieldLabel htmlFor={id}>
              {label}{" "}
              {required && (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    }
                  />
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
              <Control
                id={id}
                name={field.name}
                value={field.state.value}
                type={multiline ? undefined : type}
                autoComplete={autoComplete}
                required={required}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-invalid={isInvalid}
                aria-describedby={describedBy}
                {...inputProps}
              />
              {loader && (
                <InputGroupAddon align="inline-end">
                  <Loader2
                    aria-label="Fetching title"
                    className="animate-spin text-primary motion-reduce:animate-none"
                  />
                </InputGroupAddon>
              )}
            </InputGroup>

            {description && (
              <FieldDescription id={`${id}-description`}>{description}</FieldDescription>
            )}
            {isInvalid && <FieldError id={`${id}-error`} errors={field.state.meta.errors} />}
          </Field>
        );
      }}
    </form.Field>
  );
}
