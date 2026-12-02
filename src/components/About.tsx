import Image from "next/image";

import aboutPic from "@/assets/about.jpg";
import experienceIcon from "@/assets/experience.png";
import educationIcon from "@/assets/education.png";
import { about } from "@/data/portfolio";
import {
  NextSectionArrow,
  SectionHeading,
  cardClass,
  cardRowClass,
  iconClass,
  picContainerClass,
  sectionClass,
} from "@/components/ui";

export default function About() {
  return (
    <section id="about" className={sectionClass}>
      <SectionHeading eyebrow="Get to know more" title="About Me" />

      <div className="xl:flex xl:h-[80%] xl:gap-16">
        <div className={picContainerClass}>
          <Image
            src={aboutPic}
            alt="Chiamaka"
            className="h-full w-auto max-w-full rounded-[2rem] object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className={cardRowClass}>
            <div className={`${cardClass} bg-white`}>
              <Image src={experienceIcon} alt="" className={iconClass} />
              <h3 className="text-lg font-bold">Experience</h3>
              <p>
                {about.experience[0]}
                <br />
                {about.experience[1]}
              </p>
            </div>
            <div className={`${cardClass} bg-white`}>
              <Image src={educationIcon} alt="" className={iconClass} />
              <h3 className="text-lg font-bold">Education</h3>
              <p>{about.education}</p>
            </div>
          </div>

          <div className="p-4 text-justify sm:text-left">
            <p>{about.bio}</p>
          </div>
        </div>
      </div>

      <NextSectionArrow href="#experience" />
    </section>
  );
}
