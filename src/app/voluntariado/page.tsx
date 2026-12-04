import { PageContainer, PageHeading } from "@/components/page-heading";
import { ListRow } from "@/components/list-row";
import { volunteering, volunteeringPage } from "@/content/site";

export default function VoluntariadoPage() {
  return (
    <PageContainer>
      <PageHeading
        eyebrow={volunteeringPage.eyebrow}
        title={volunteeringPage.title}
        description={volunteeringPage.description}
      />
      <div className="mt-14">
        {volunteering.map((v, i) => (
          <ListRow key={i} item={v} />
        ))}
      </div>
    </PageContainer>
  );
}
