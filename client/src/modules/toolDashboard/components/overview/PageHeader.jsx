import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import { cn } from "@/lib/utils";

/** Full literal class names, so Tailwind can detect them */
const THEMES = {
  yellow: { box: "bg-yellow-500/10", icon: "text-yellow-500 fill-yellow-500" },
  purple: { box: "bg-purple-500/10", icon: "text-purple-500 fill-purple-500" },
  blue: { box: "bg-blue-500/10", icon: "text-blue-500 fill-blue-500" },
  green: { box: "bg-green-500/10", icon: "text-green-500 fill-green-500" },
  red: { box: "bg-red-500/10", icon: "text-red-500 fill-red-500" },
};

const PageHeader = ({ icon: Icon, theme = "purple", label, description }) => {
  const { box, icon } = THEMES[theme] ?? THEMES.purple;

  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center gap-3">
        <div className={cn("rounded-xl p-2", box)}>
          <Icon size={24} className={icon} />
        </div>
        <div>
          <Heading className="my-0!">{label}</Heading>
          <Text>{description}</Text>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
