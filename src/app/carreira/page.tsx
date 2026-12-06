import { CareerTimeline } from "@/components/career-timeline";
import { PageContainer, PageHeading } from "@/components/page-heading";
import { ResumeLink } from "@/components/resume-link";
import { careerPage } from "@/content/site";

export default function CarreiraPage() {
  return (
    <PageContainer>
      <PageHeading
        eyebrow={careerPage.eyebrow}
        title={careerPage.fullTitle}
        description={careerPage.fullDescription}
        action={<ResumeLink>{careerPage.resume}</ResumeLink>}
      />
      <div className="mt-14">
        <CareerTimeline variant="full" />
      </div>
    </PageContainer>
  );
}
