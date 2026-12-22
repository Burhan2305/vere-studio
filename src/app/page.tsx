import { ArchCategories } from "@/components/home/ArchCategories";
import { BestSellers } from "@/components/home/BestSellers";
import { BridalEdit } from "@/components/home/BridalEdit";
import { EasternEdit } from "@/components/home/EasternEdit";
import { HeroCampaign } from "@/components/home/HeroCampaign";
import { HouseStory } from "@/components/home/HouseStory";
import { TrustRow } from "@/components/home/TrustRow";

export default function Home() {
  return (
    <>
      <HeroCampaign />
      <TrustRow />
      <EasternEdit />
      <BridalEdit />
      <ArchCategories />
      <BestSellers />
      <HouseStory />
    </>
  );
}
