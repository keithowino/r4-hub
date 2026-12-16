import Heading from "@/components/ui/typography/Heading";
import { cn } from "@/lib/utils";

export default function SectionHeader({
  label,
  description,
  wrapperClass = "justify-center",
  labelClass,
}) {
  return (
    <div className={cn("py-4", wrapperClass)}>
      <Heading level={5} className={cn("uppercase text-primary", labelClass)}>
        {label}
      </Heading>
      {description && <Heading>{description}</Heading>}
    </div>
  );
}
