import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { trackLogin } from "@/lib/services/index.js";
import { useIdentity } from "@/platform/index.js";
import { useForm } from "@tanstack/react-form";
import { loginFormSchema } from "../validators/index.js";
import { getDestination, getErrorMessage } from "@/lib/utils.js";
import { AuthTextField } from "../components/index.js";
import { FieldGroup } from "@/components/ui/field.jsx";
import FormError from "@/components/ui/custom/FormError.jsx";
import { Button } from "@/components/ui/button.jsx";

const Login = () => {
    const { login } = useIdentity();

    const navigate = useNavigate();
    const location = useLocation();

    const [submitError, setSubmitError] = useState(null);

    const form = useForm({
        defaultValues: {
            email: "",
            password: "",
        },

        validators: {
            onSubmit: loginFormSchema,
            onchange: loginFormSchema,
            onBlur: loginFormSchema,
        },

        onSubmit: async ({ value }) => {
            setSubmitError(null);

            try {
                await login({
                    email: value.email.trim(),
                    password: value.password,
                });

                trackLogin("email");

                navigate(getDestination(location), { replace: true });
            } catch (error) {
                setSubmitError(getErrorMessage(error, "login"));
            }
        },
    });

    return (
        <form
            id="login-user-form"
            noValidate
            onSubmit={(event) => {
                event.preventDefault();
                event.stopPropagation();
                form.handleSubmit();
            }}
        >
            <FieldGroup>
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

                <AuthTextField
                    autoComplete="current-password"
                    fieldName="password"
                    form={form}
                    label="Password"
                    required
                    type="password"
                />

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
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-md"
                            >
                                {isSubmitting ? "Please wait..." : "Log in"}
                            </Button>
                        )}
                    </form.Subscribe>
                </div>
            </FieldGroup>
        </form>
    );
};

export default Login;
