import { Experience } from "@/components/experience";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ResumeLink } from "@/components/resume-link";
import { career, careerPage } from "@/content/site";

const PHOTO_HEIGHTS = [260, 220];

export function CareerSection() {
  return (
    <section id="carreira" aria-labelledby="carreira-titulo" className="relative">
      <div className="mx-auto w-full max-w-[1064px] px-5 pt-[104px] pb-16">
        <div data-lock className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-xs">{careerPage.eyebrow}</p>
            <h2
              id="carreira-titulo"
              className="mt-2.5 font-display text-[clamp(30px,3.4vw,38px)] leading-[1.05] font-bold tracking-[-0.025em] [font-stretch:118%]"
            >
              {careerPage.title}
            </h2>
          </div>
          <ResumeLink>{careerPage.resume}</ResumeLink>
        </div>

        <ExperienceTimeline>
          {career.map((c, i) => (
            <Experience key={i} item={c} photoHeight={PHOTO_HEIGHTS[Math.min(i, 1)]} />
          ))}
        </ExperienceTimeline>
      </div>
    </section>
  );
}
