import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Link, Tag, FileText, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { trackResourceCreated } from "@/lib/services";
import { useCommon } from "@/platform";
import { Button } from "@/components/ui/button";
import { useForm } from "@tanstack/react-form";
import { createResourceRequestSchema } from "../../validators/index.js";
import { getErrorMessage } from "@/lib/utils.js";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field.jsx";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import ResourceTextField from "./ResourceTextField.jsx";
import { resourceService } from "@/modules/resources/index.js";
import ResourceEmojiPickerField from "./ResourceEmojiPickerField.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.jsx";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.jsx";
import { FeatureGrid } from "@/components/ui/custom/layouts/index.js";
import { Textarea } from "@/components/ui/textarea.jsx";
import FormError from "@/components/ui/custom/FormError.jsx";

const AddResourceModal = ({ isOpen, onClose, onSave, editingResource = null }) => {
  const { categories, categoryColors } = useCommon();
  const [isFetchingTitle, setIsFetchingTitle] = useState(false);
  const [submitError, setSubmitError] = useState(null);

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

  /**
   * -----------------------------------------------------------
   * Auto-fetch title from URL
   * -----------------------------------------------------------
   *
   * Retrieves page metadata through our authenticated backend
   * instead of relying on an external browser-side CORS proxy.
   */
  const fetchPageTitle = async (url) => {
    try {
      const metadata = await resourceService.getResourceMetadata(url);

      if (metadata?.title?.trim()) {
        return metadata.title.trim();
      }

      /**
       * Fallback: derive a readable title from the URL hostname
       * when the backend cannot extract a page title.
       */
      const domain = new URL(url).hostname;

      return domain
        .replace(/^www\./, "")
        .split(".")[0]
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    } catch (error) {
      console.error("Failed to fetch page title:", error);
      return "";
    }
  };

  const handleUrlChange = async (url) => {
    if (!url.trim()) return;

    if (form.getFieldValue("title").trim()) return;

    let parsedUrl;

    try {
      parsedUrl = new URL(url);
    } catch {
      return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) return;

    setIsFetchingTitle(true);

    try {
      const fetchedTitle = await fetchPageTitle(url);

      if (!fetchedTitle) return;

      /**
       * Ensure the response still belongs to the current URL.
       */
      if (form.getFieldValue("url") !== url) return;

      /**
       * Ensure the user has not manually entered a title
       * while the metadata request was running.
       */
      if (form.getFieldValue("title").trim()) return;

      form.setFieldValue("title", fetchedTitle);

      toast.success("Title auto-fetched! ✨");
    } catch (error) {
      console.error("Failed to fetch title:", error);
    } finally {
      setIsFetchingTitle(false);
    }
  };

  const form = useForm({
    defaultValues: {
      url: "",
      title: "",
      icon: "🔗",
      category: "Other",
      tags: "",
      notes: "",
    },

    validators: {
      onSubmit: createResourceRequestSchema,
      onChange: createResourceRequestSchema,
      onBlur: createResourceRequestSchema,
    },

    onSubmit: async ({ value }) => {
      setSubmitError(null);

      try {
        const tagsArray = value.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag);

        /**
         * Send emoji as icon
         * The backend will generate favicon URL from the domain
         */
        const resourceData = {
          title: value.title.trim(),
          url: value.url.trim(),
          category: value.category,
          tags: tagsArray,
          notes: value.notes.trim(),
          icon: value.icon || "🔗",
        };

        await onSave(resourceData);

        if (!editingResource) {
          trackResourceCreated(resourceData.category, resourceData.tags.length);
        }

        onClose();
      } catch (error) {
        console.error("Error saving resource:", error);
        setSubmitError(getErrorMessage(error));
        toast.error(error.message || "Failed to save resource");
      }
    },
  });

  /**
   * Initialize the form whenever the modal opens or the
   * selected resource changes.
   */
  useEffect(() => {
    if (!isOpen) return;

    /** Reset previous form values and validation state. */
    form.reset();

    /** Editing: Populate fields from the selected resource. */
    form.setFieldValue("url", editingResource?.url ?? "");
    form.setFieldValue("title", editingResource?.title ?? "");
    form.setFieldValue("icon", editingResource?.icon ?? "🔗");
    form.setFieldValue("category", editingResource?.category ?? "Other");
    form.setFieldValue("tags", editingResource?.tags?.join(", ") ?? "");
    form.setFieldValue("notes", editingResource?.notes ?? "");

    /** Reset modal-specific state. */
    setSubmitError(null);
    setIsFetchingTitle(false);
  }, [isOpen, editingResource]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.3 }}
          className="relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
        >
          <Card>
            <CardHeader className="flex items-center">
              <div className="p-2 rounded-lg bg-linear-to-br from-blue-500/20 to-purple-500/20">
                <Sparkles size={20} className="text-blue-400" />
              </div>
              <div className="ml-3">
                <CardTitle className="text-xl">
                  {editingResource ? "Edit Resource" : "Add New Resource"}
                </CardTitle>
                <CardDescription>
                  {editingResource
                    ? "Update your resource details"
                    : "Add a new resource to your collection"}
                </CardDescription>
              </div>
              <CardAction className="ml-auto">
                <Button onClick={onClose}>
                  <X size={20} />
                </Button>
              </CardAction>
            </CardHeader>

            <CardContent>
              <form
                id="create-resource-form"
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  form.handleSubmit();
                }}
              >
                <FieldGroup>
                  <ResourceTextField
                    fieldName="url"
                    form={form}
                    icon={Link}
                    label="URL"
                    placeholder="https://example.com"
                    required
                    description="💡 Title will be auto-fetched from the URL"
                    type="url"
                    listeners={{
                      onChangeDebounceMs: 700,

                      onChange: ({ value }) => {
                        handleUrlChange(value);
                      },
                    }}
                    loader={isFetchingTitle}
                  />

                  <ResourceTextField
                    fieldName="title"
                    form={form}
                    icon={FileText}
                    label="Title"
                    placeholder="e.g., ChatGPT, GitHub, MangoDB"
                    required
                    minLength={1}
                    maxLength={100}
                  />

                  <FeatureGrid columns={2}>
                    <ResourceEmojiPickerField form={form} />

                    <form.Field
                      name="category"
                      children={(field) => {
                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor="resource-category">
                              Category{" "}
                              <Tooltip>
                                <TooltipTrigger
                                  render={<span className="text-destructive">*</span>}
                                />
                                <TooltipContent>
                                  <p>Required input</p>
                                </TooltipContent>
                              </Tooltip>
                            </FieldLabel>

                            <Select
                              value={field.state.value}
                              /**
                               * `onValueChange` is deliberately used here rather
                               * than `onChange`.
                               *
                               * `ResourceTextField` uses a regular input component.
                               * Its `onChange` handler receives a DOM event, which is why
                               * the `eventOrValue` conversion is necessary there.
                               *
                               * A shadcn Select is different. Its `onValueChange` callback
                               * provides the selected value directly.
                               */
                              onValueChange={(value) => {
                                field.handleChange(value);
                              }}
                              onOpenChange={(open) => {
                                if (!open) {
                                  field.handleBlur();
                                }
                              }}
                            >
                              <SelectTrigger id="resource-category" aria-invalid={isInvalid}>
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

                            {isInvalid && (
                              <FieldError
                                id="resource-category-error"
                                errors={field.state.meta.errors}
                              />
                            )}
                          </Field>
                        );
                      }}
                    />
                  </FeatureGrid>

                  <ResourceTextField
                    fieldName="tags"
                    form={form}
                    icon={Tag}
                    label="Tags"
                    placeholder="AI, LLM, API, Database, Cloud"
                    required
                    description="Separate tags with commas"
                    minLength={1}
                  />

                  <ResourceTextField
                    as={Textarea}
                    fieldName="notes"
                    form={form}
                    label="Notes"
                    placeholder="Brief description of the resource..."
                    maxLength={500}
                  />

                  {submitError && <FormError clearError={setSubmitError}>{submitError}</FormError>}
                </FieldGroup>
              </form>
            </CardContent>
            <CardFooter>
              <Field orientation="horizontal">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>

                <form.Subscribe
                  selector={(state) => ({
                    isSubmitting: state.isSubmitting,
                    canSubmit: state.canSubmit,
                  })}
                >
                  {/** Subscription to isValid separately is not needed unless i intend to use it for another purpose. */}
                  {({ isSubmitting, canSubmit }) => (
                    <Button
                      type="submit"
                      /** associates the button with your the form, even though the button is outside the <form> element. */
                      form="create-resource-form"
                      disabled={isSubmitting || !canSubmit}
                    >
                      {isSubmitting
                        ? editingResource
                          ? "Updating..."
                          : "Saving..."
                        : editingResource
                          ? "Update Resource"
                          : "Save Resource"}
                    </Button>
                  )}
                </form.Subscribe>
              </Field>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};;

export default AddResourceModal;
