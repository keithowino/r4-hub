import { SkeletonResourceCard } from "@/components/custom/layout";
import { FeatureGrid } from "@/components/ui/custom/layouts";

/** Shown inside the content area while a lazy page chunk loads */
const RouteFallback = () => (
  <FeatureGrid columns="autoFill" aria-busy="true">
    {Array.from({ length: 6 }, (_, i) => (
      <SkeletonResourceCard key={i} />
    ))}
  </FeatureGrid>
);

export default RouteFallback;
