import { Experience, type ExperienceVariant } from "@/components/experience";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { career } from "@/content/site";

const PHOTO_HEIGHTS = [260, 220];

export function CareerTimeline({ variant }: { variant: ExperienceVariant }) {
  return (
    <ExperienceTimeline>
      {career.map((c, i) => (
        <Experience key={i} item={c} variant={variant} photoHeight={PHOTO_HEIGHTS[Math.min(i, 1)]} />
      ))}
    </ExperienceTimeline>
  );
}
