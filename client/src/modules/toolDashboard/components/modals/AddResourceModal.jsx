import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    Link,
    Tag,
    FileText,
    Loader,
    Globe,
    FolderOpen,
    Sparkles,
} from "lucide-react";
import { toast } from "react-toastify";
import { trackResourceCreated } from "@/lib/services";
import { useCommon } from "@/platform";
import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import { Button } from "@/components/ui/button";
import { useForm } from "@tanstack/react-form";
import { createResourceRequestSchema } from "../../validators/index.js";
import { cn, getErrorMessage } from "@/lib/utils.js";
import { FieldGroup } from "@/components/ui/field.jsx";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card.jsx";
import ResourceTextField from "./ResourceTextField.jsx";
import { resourceService } from "@/modules/resources/index.js";

const AddResourceModal = ({
    isOpen,
    onClose,
    onSave,
    editingResource = null,
}) => {
    const { categories, categoryColors } = useCommon();
    const [isFetchingTitle, setIsFetchingTitle] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    /**
     * ----------------------------------------------------------
     * Important consideration: concurrent requests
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

        // Do not overwrite a title entered manually.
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
            title: "",
            url: "",
            category: "",
            tags: "",
            notes: "",
            icon: "", // Store emoji separately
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
                    icon: value.icon,
                };

                await onSave(resourceData);
                trackResourceCreated(
                    resourceData.category,
                    resourceData.tags.length,
                );
                onClose();
            } catch (error) {
                console.error("Error saving resource:", error);
                setSubmitError(getErrorMessage(error));
                toast.error(error.message || "Failed to save resource");
            }
        },
    });

    // // Reset form when modal opens/closes
    // useEffect(() => {
    // 	if (isOpen && editingResource) {
    // 		setFormData({
    // 			title: editingResource.title || "",
    // 			url: editingResource.url || "",
    // 			category: editingResource.category || "AI Tools",
    // 			tags: editingResource.tags?.join(", ") || "",
    // 			notes: editingResource.notes || "",
    // 			icon: editingResource.icon || "🔗",
    // 		});
    // 	} else if (isOpen && !editingResource) {
    // 		setFormData({
    // 			title: "",
    // 			url: "",
    // 			category: "AI Tools",
    // 			tags: "",
    // 			notes: "",
    // 			icon: "🔗",
    // 		});
    // 	}
    // }, [isOpen, editingResource]);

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
                    className="relative w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden max-h-[90vh]"
                >
                    <Card>
                        <CardHeader className="flex items-center">
                            <div className="p-2 rounded-lg bg-linear-to-br from-blue-500/20 to-purple-500/20">
                                <Sparkles size={20} className="text-blue-400" />
                            </div>
                            <div className="ml-3">
                                <CardTitle className="text-xl">
                                    {editingResource
                                        ? "Edit Resource"
                                        : "Add New Resource"}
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
                                        label="URL"
                                        icon={Link}
                                        type="url"
                                        placeholder="https://example.com"
                                        required
                                        description
                                        form={form}
                                        fieldName="url"
                                        listeners={{
                                            onChangeDebounceMs: 700,

                                            onChange: ({ value }) => {
                                                handleUrlChange(value);
                                            },
                                        }}
                                        loader={isFetchingTitle}
                                    />

                                    <ResourceTextField
                                        label="Title"
                                        icon={FileText}
                                        placeholder="e.g., ChatGPT, GitHub, MangoDB"
                                        required
                                        form={form}
                                        minLength={1}
                                        maxLength={100}
                                        fieldName="title"
                                    />

                                    {/* {submitError && (
                                    <FormError clearError={setSubmitError}>
                                        {submitError}
                                    </FormError>
                                )} */}

                                    {/* <div className="flex flex-col gap-3">
                                    <form.Subscribe
                                        selector={(state) => ({
                                            isSubmitting: state.isSubmitting,
                                            isValid: state.isValid,
                                            canSubmit: state.canSubmit,
                                        })}
                                    >
                                        {({
                                            isSubmitting,
                                            canSubmit,
                                            isValid,
                                        }) => (
                                            <Button
                                                type="submit"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting
                                                    ? "Please wait..."
                                                    : "Create account"}
                                            </Button>
                                        )}
                                    </form.Subscribe>
                                </div> */}
                                </FieldGroup>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default AddResourceModal;
