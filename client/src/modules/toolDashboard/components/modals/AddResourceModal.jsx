import { useRef, useState } from "react";
import { useForm } from "@tanstack/react-form";
import { FileText, Link, Tag, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field.jsx";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.jsx";
import FormError from "@/components/ui/custom/FormError.jsx";
import { useIsMobile } from "@/hooks/use-mobile";
import { trackResourceCreated } from "@/lib/services";
import { getErrorMessage } from "@/lib/utils.js";
import { resourceService } from "@/modules/resources/index.js";
import { useCommon } from "@/platform";
import { createResourceRequestSchema } from "../../validators/index.js";
import ResourceEmojiPickerField from "./ResourceEmojiPickerField.jsx";
import ResourceTextField from "./ResourceTextField.jsx";
import { Separator } from "@/components/ui/separator.jsx";
import { FeatureGrid } from "@/components/ui/custom/layouts/index.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.jsx";

/**
 * ----------------------------------------------------------
 * * Important consideration: concurrent requests
 * ----------------------------------------------------------
 *
 * There is one subtle issue worth addressing before we consider.
 *  - Your URL field uses:
 *
 * ```js
 * onChangeDebounceMs: 700,
 * ```
 *
 * Suppose the user enters URL A, then quickly changes it to URL B.
 * Both metadata requests could run concurrently. Your existing
 * URL comparison prevents the response for A from overwriting B's title.
 * However, there is a separate loading-state issue: request A might
 * finish while request B is still running, causing the loader to
 * disappear prematurely.
 *
 * We can address this with a request identifier in a subsequent
 * refinement if necessary. I would avoid adding unnecessary
 * complexity before verifying the basic integration.
 */

const TITLE_MAX = 100;

const toFormValues = (resource) => ({
  url: resource?.url ?? "",
  title: resource?.title ?? "",
  icon: resource?.icon ?? "🔗",
  category: resource?.category ?? "Other",
  tags: resource?.tags?.join(", ") ?? "",
  notes: resource?.notes ?? "",
});

const titleFromHostname = (url) =>
  new URL(url).hostname
    .replace(/^www\./, "")
    .split(".")[0]
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

/**
 * -----------------------------------------------------------
 * Auto-fetch title from URL
 * -----------------------------------------------------------
 *
 * Retrieves page metadata through our authenticated backend,
 * falling back to the hostname instead of relying on an external
 * browser-side CORS proxy.
 */
const fetchPageTitle = async (url) => {
  try {
    const metadata = await resourceService.getResourceMetadata(url);
    if (metadata?.title?.trim()) return metadata.title.trim();
  } catch (error) {
    console.error("Failed to fetch page title:", error);
  }
  return titleFromHostname(url);
};

export default function AddResourceModal({ isOpen, onClose, onSave, editingResource = null }) {
  const isMobile = useIsMobile();

  /**
   * Remember which resource the drawer was opened for, so
   * the content does not flip to "Add" while the close
   * animation is running.
   */
  const [resource, setResource] = useState(editingResource);
  if (isOpen && resource !== editingResource) setResource(editingResource);

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      swipeDirection={isMobile ? "down" : "right"}
      showSwipeHandle={isMobile}
    >
      <DrawerContent className="data-[swipe-axis=x]:w-full data-[swipe-axis=x]:sm:max-w-md data-[swipe-axis=y]:max-h-[92dvh]">
        <DrawerHeader className="flex-row items-start justify-between gap-4 text-left py-2">
          <div className="space-y-1 text-left">
            <DrawerTitle className="text-lg">
              {resource ? "Edit resource" : "Add resource"}
            </DrawerTitle>
            <DrawerDescription>
              {resource ? "Update the saved details." : "Paste a link and we’ll suggest a title."}
            </DrawerDescription>
          </div>
          <DrawerClose render={<Button size="icon" aria-label="Close" />}>
            <X />
          </DrawerClose>
        </DrawerHeader>

        <Separator />

        {/* Mounted per resource, so no reset effect is needed. */}
        <ResourceForm
          key={resource?.id ?? "new"}
          resource={resource}
          autoFocus={!isMobile && !resource}
          onClose={onClose}
          onSave={onSave}
        />
      </DrawerContent>
    </Drawer>
  );
}

function ResourceForm({ resource, autoFocus, onClose, onSave }) {
  const { categories } = useCommon();
  const [isFetchingTitle, setIsFetchingTitle] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const latestRequest = useRef(0);
  const autoTitle = useRef("");

  const form = useForm({
    defaultValues: toFormValues(resource),
    /** onChange validators also run on submit. */
    validators: { onChange: createResourceRequestSchema },
    onSubmit: async ({ value }) => {
      setSubmitError(null);

      const resourceData = {
        title: value.title.trim(),
        url: value.url.trim(),
        category: value.category,
        tags: value.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        notes: value.notes.trim(),
        icon: value.icon || "🔗",
      };

      try {
        await onSave(resourceData);
        if (!resource) trackResourceCreated(resourceData.category, resourceData.tags.length);
        onClose();
      } catch (error) {
        console.error("Error saving resource:", error);
        setSubmitError(getErrorMessage(error));
      }
    },
  });

  /** Fill the title unless the user has typed their own. */
  const handleUrlChange = async (url) => {
    const requestId = ++latestRequest.current;
    const canReplaceTitle = () => {
      const title = form.getFieldValue("title").trim();
      return !title || title === autoTitle.current;
    };

    if (!/^https?:\/\//i.test(url) || !URL.canParse(url) || !canReplaceTitle()) {
      setIsFetchingTitle(false);
      return;
    }

    setIsFetchingTitle(true);
    const title = (await fetchPageTitle(url)).slice(0, TITLE_MAX).trim();

    /** A newer URL has taken over. */
    if (requestId !== latestRequest.current) return;

    setIsFetchingTitle(false);
    if (form.getFieldValue("url") === url && canReplaceTitle()) {
      autoTitle.current = title;
      form.setFieldValue("title", title);
    }
  };

  return (
    <form
      id="create-resource-form"
      noValidate
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      <div className="min-h-0 flex-1 scroll-fade overflow-y-auto overscroll-contain p-4">
        <FieldGroup>
          <ResourceTextField
            fieldName="url"
            form={form}
            icon={Link}
            label="URL"
            type="url"
            placeholder="https://example.com"
            required
            autoFocus={autoFocus}
            loader={isFetchingTitle}
            listeners={{
              onChangeDebounceMs: 700,
              onChange: ({ value }) => handleUrlChange(value),
            }}
          />

          <FeatureGrid columns={"autoStart"}>
            <ResourceEmojiPickerField form={form} />
            <ResourceTextField
              fieldName="title"
              form={form}
              icon={FileText}
              label="Title"
              placeholder="e.g. GitHub, MongoDB"
              required
              maxLength={TITLE_MAX}
            />
          </FeatureGrid>

          <form.Field name="category">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="resource-category">
                    Category{" "}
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
                  </FieldLabel>

                  {/**
                   * `onValueChange` is deliberately used here rather
                   * than `onChange`.
                   *
                   * It is not using a regular input component.
                   * `onChange` handler from an iInput component receive
                   * DOM events, which is why the `eventOrValue` conversion is
                   * necessary there.
                   *
                   * A shadcn Select is different. Its `onValueChange` callback
                   * provides the selected value directly.
                   */}
                  <Select
                    value={field.state.value}
                    onValueChange={field.handleChange}
                    onOpenChange={(open) => !open && field.handleBlur()}
                  >
                    <SelectTrigger
                      id="resource-category"
                      className="w-full"
                      aria-invalid={isInvalid}
                    >
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {categories.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <ResourceTextField
            fieldName="tags"
            form={form}
            icon={Tag}
            label="Tags"
            placeholder="AI, API, Database"
            required
            description="Separate tags with commas."
          />

          <ResourceTextField
            multiline
            fieldName="notes"
            form={form}
            label="Notes"
            placeholder="What is it useful for?"
            maxLength={500}
          />
        </FieldGroup>
      </div>

      <Separator />

      <DrawerFooter  className="py-2">
        {submitError && <FormError clearError={setSubmitError}>{submitError}</FormError>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving…" : resource ? "Save changes" : "Save resource"}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </DrawerFooter>
    </form>
  );
}
