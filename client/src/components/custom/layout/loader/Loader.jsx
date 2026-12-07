import { Text } from "@/components/ui/typography/Text";
import { Loader2 } from "lucide-react";
import Logo from "@/components/custom/Logo";
import { MetaDataInsert } from "@/platform/index.js";

export const PageLoader = ({ msg, size = "md", addSEO = undefined }) => {
    const defaultStatus = { msg: "Loading..." };

    return (
        <>
            {addSEO && (
                <MetaDataInsert title={addSEO.title || defaultStatus.msg} />
            )}

            <div className="min-h-screen flex flex-col gap-6 items-center justify-center">
                <Logo size={size} />
                <div className="flex gap-2 text-center">
                    <Loader2 className="animate-spin" />
                    <Text>{msg || defaultStatus.msg}</Text>
                </div>
            </div>
        </>
    );
};
