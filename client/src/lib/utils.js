import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import platformData from "@/platform/data.js";

const { THEME_OPTIONS } = platformData;

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function displayName(user, fallback = "User") {
    const first = user?.firstName?.trim();
    const last = user?.lastName?.trim();
    if (first && last) return `${first} ${last}`;
    return first || user?.email || fallback;
}

export function getInitials(user) {
    const source = displayName(user);
    return source
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0] ?? "")
        .join("")
        .toUpperCase();
}

export function memberSince(user) {
    let output = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
          })
        : "—";

    return output;
}

export function getErrorMessage(error, mode) {
    if (error?.status === 400) {
        return (
            error.message || "Check the information you entered and try again."
        );
    }

    if (error?.status === 401) {
        return mode === "login"
            ? "The email or password is incorrect."
            : "We couldn't complete registration with those details.";
    }

    if (error?.status === 409) {
        return "An account with those details may already exist.";
    }

    if (error?.code === "NETWORK_ERROR") {
        return "We couldn't connect to the server. Check your connection and try again.";
    }

    if (error?.status >= 500) {
        return "The service is temporarily unavailable. Please try again.";
    }

    return error?.message || "Something went wrong. Please try again.";
}

export function getDestination(location) {
    const from = location.state?.from;

    if (
        !from?.pathname ||
        from.pathname === "/login" ||
        from.pathname === "/register"
    ) {
        return "/overview";
    }

    return `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`;
}

export function isValidTheme(theme) {
    let validateThemeOutput;

    const validateTheme = THEME_OPTIONS.find((item) => item.value === theme);

    if (validateTheme) {
        validateThemeOutput = true;
    } else {
        validateThemeOutput = false;
    }

    return validateThemeOutput;
}
