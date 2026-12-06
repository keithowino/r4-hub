import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useIdentity } from "@/platform/index.js";
import { FeatureGrid } from "@/components/ui/custom/layouts/index.js";
import { useForm } from "@tanstack/react-form";
import { registerFormSchema } from "../validators/index.js";
import { getDestination, getErrorMessage } from "@/lib/utils.js";
import { FieldGroup } from "@/components/ui/field.jsx";
import { AuthTextField } from "../components/index.js";
import { Button } from "@/components/ui/button.jsx";
import FormError from "@/components/ui/custom/FormError.jsx";
import { trackRegistration } from "@/lib/services/index.js";

const RegisterPage = () => {
    const { register } = useIdentity();

    const location = useLocation();
    const navigate = useNavigate();

    const [submitError, setSubmitError] = useState(null);

    const form = useForm({
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },

        validators: {
            onSubmit: registerFormSchema,
            onChange: registerFormSchema,
            onBlur: registerFormSchema,
        },

        onSubmit: async ({ value }) => {
            setSubmitError(null);

            try {
                await register({
                    firstName: value.firstName.trim(),
                    lastName: value.lastName.trim(),
                    email: value.email.trim(),
                    password: value.password,
                });

                trackRegistration("email");

                navigate(getDestination(location), { replace: true });
            } catch (error) {
                setSubmitError(getErrorMessage(error, "register"));
            }
        },
    });

    return (
        <form
            id="register-user-form"
            noValidate
            onSubmit={(event) => {
                event.preventDefault();
                event.stopPropagation();
                form.handleSubmit();
            }}
        >
            <FieldGroup>
                <FeatureGrid columns={2}>
                    <AuthTextField
                        autoComplete="given-name"
                        label="First Name"
                        maxLength={50}
                        placeholder="Carly"
                        required
                        form={form}
                        fieldName="firstName"
                    />

                    <AuthTextField
                        autoComplete="additional-name"
                        fieldName="lastName"
                        form={form}
                        label="Last Name"
                        maxLength={50}
                        placeholder="Linux"
                    />
                </FeatureGrid>

                <AuthTextField
                    autoComplete="email"
                    fieldName="email"
                    form={form}
                    label="Email"
                    maxLength={254}
                    placeholder="linuxdistro@example.com"
                    required
                    type="email"
                />

                <FeatureGrid columns={2}>
                    <AuthTextField
                        autoComplete="new-password"
                        fieldName="password"
                        form={form}
                        label="Password"
                        maxLength={128}
                        minLength={8}
                        required
                        type="password"
                    />

                    <AuthTextField
                        autoComplete="new-password"
                        fieldName="confirmPassword"
                        form={form}
                        label="Confirm Password"
                        maxLength={128}
                        minLength={8}
                        required
                        type="password"
                    />
                </FeatureGrid>

                {submitError && (
                    <FormError clearError={setSubmitError}>
                        {submitError}
                    </FormError>
                )}

                <div className="flex flex-col gap-3">
                    <form.Subscribe
                        selector={(state) => ({
                            isSubmitting: state.isSubmitting,
                            isValid: state.isValid,
                            canSubmit: state.canSubmit,
                        })}
                    >
                        {({ isSubmitting, canSubmit, isValid }) => (
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting
                                    ? "Please wait..."
                                    : "Create account"}
                            </Button>
                        )}
                    </form.Subscribe>
                </div>
            </FieldGroup>
        </form>
    );
};

export default RegisterPage;
