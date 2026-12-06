import { Text } from "@/components/ui/typography/Text";
import { Loader2 } from "lucide-react";
import Logo from "@/components/custom/Logo";

export const PageLoader = ({ msg = "Loading...", size = "md" }) => (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center">
        <Logo size={size} />
        <div className="flex gap-2 text-center">
            <Loader2 className="animate-spin" />
            <Text>{msg}</Text>
        </div>
    </div>
);
