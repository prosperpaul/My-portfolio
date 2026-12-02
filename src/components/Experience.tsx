import Image from "next/image";

import checkIcon from "@/assets/check-mark.png";
import { skillGroups } from "@/data/portfolio";
import {
  NextSectionArrow,
  SectionHeading,
  cardClass,
  cardRowClass,
  iconClass,
  sectionClass,
  subtitleClass,
} from "@/components/ui";

export default function Experience() {
  return (
    <section id="experience" className={`${sectionClass} mt-8`}>
      <SectionHeading eyebrow="Explore My" title="Experience" />

      <div className="mt-8 flex flex-col justify-center xl:mt-0">
        <div className={cardRowClass}>
          {skillGroups.map((group) => (
            <div key={group.title} className={`${cardClass} bg-white`}>
              <h2 className={`${subtitleClass} mb-8 text-muted`}>
                {group.title}
              </h2>
              <div className="flex flex-wrap justify-around gap-10 text-left">
                {group.skills.map((skill) => (
                  <article key={skill.name} className="w-20">
                    <Image src={checkIcon} alt="" className={iconClass} />
                    <div>
                      <h3 className="text-lg font-bold">{skill.name}</h3>
                      <p>{skill.level}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <NextSectionArrow href="#projects" />
    </section>
  );
}
