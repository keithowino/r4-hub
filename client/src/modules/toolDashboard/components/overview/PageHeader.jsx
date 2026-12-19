import Heading from "@/components/ui/typography/Heading";
import { Text } from "@/components/ui/typography/Text";
import { cn } from "@/lib/utils";

const PageHeader = ({ icon: Icon, theme, label, description }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className={cn("p-2 rounded-xl", `bg-${theme}-500/10`)}>
          <Icon size={24} className={cn(`text-${theme}-500`, `fill-${theme}-500`)} />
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
