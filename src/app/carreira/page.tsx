import { CareerTimeline } from "@/components/career-timeline";
import { PageContainer, PageHeading } from "@/components/page-heading";
import { careerPage } from "@/content/site";

export default function CarreiraPage() {
  return (
    <PageContainer>
      <PageHeading
        eyebrow={careerPage.eyebrow}
        title={careerPage.fullTitle}
        description={careerPage.fullDescription}
      />
      <div className="mt-14">
        <CareerTimeline variant="full" />
      </div>
    </PageContainer>
  );
}
