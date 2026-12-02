import Image from "next/image";

import emailIcon from "@/assets/email.png";
import linkedinIcon from "@/assets/linkedin.png";
import { profile } from "@/data/portfolio";
import { SectionHeading, textLinkClass } from "@/components/ui";

const itemClass = "m-0 flex items-center justify-center gap-2 sm:m-4";
const textClass = "text-base sm:text-lg";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative box-border m-[0.5%] flex min-h-[40vh] flex-col pt-[4vh] sm:min-h-[70vh] xl:mx-40 xl:my-0"
    >
      <SectionHeading eyebrow="Get In Touch" title="Contact Me" />

      <div className="my-8 flex flex-wrap justify-center rounded-[2rem] border-[0.1rem] border-line bg-surface p-4 sm:flex-nowrap">
        <div className={itemClass}>
          <Image
            src={emailIcon}
            alt=""
            className="box-content h-10 w-8 px-8"
          />
          <p className={textClass}>
            <a href={`mailto:${profile.email}`} className={textLinkClass}>
              {profile.email}
            </a>
          </p>
        </div>
        <div className={itemClass}>
          <Image
            src={linkedinIcon}
            alt=""
            className="box-content h-8 w-8 px-8"
          />
          <p className={textClass}>
            <a
              href={profile.contactLinkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkClass}
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
