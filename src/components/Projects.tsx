import Image from "next/image";

import { projects } from "@/data/portfolio";
import {
  ButtonLink,
  NextSectionArrow,
  SectionHeading,
  cardClass,
  cardRowClass,
  sectionClass,
  subtitleClass,
} from "@/components/ui";

export default function Projects() {
  return (
    <section id="projects" className={sectionClass}>
      <SectionHeading eyebrow="Browse My Recent" title="Projects" />

      <div className="mt-8 flex flex-col justify-center xl:mt-0">
        <div className={cardRowClass}>
          {projects.map((project) => (
            <div key={project.title} className={`${cardClass} bg-surface`}>
              <div className="flex justify-around">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="h-auto w-[90%] rounded-2xl"
                />
              </div>
              <h2 className={`${subtitleClass} m-8 text-black`}>
                {project.title}
              </h2>
              <div className="flex flex-wrap justify-center gap-4 sm:flex-nowrap">
                <ButtonLink href={project.githubUrl} variant="project" newTab>
                  Github
                </ButtonLink>
                <ButtonLink href={project.demoUrl} variant="project" newTab>
                  Live Demo
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NextSectionArrow href="#contact" />
    </section>
  );
}
