import Image from "next/image";

import profilePic from "@/assets/profile.jpg";
import linkedinIcon from "@/assets/linkedin.png";
import githubIcon from "@/assets/github.png";
import { profile } from "@/data/portfolio";
import { ButtonLink, iconClass, picContainerClass } from "@/components/ui";

export default function Hero() {
  return (
    <section
      id="profile"
      className="box-border m-[0.5%] mb-0 min-h-[83vh] pt-[4vh] sm:mb-24 xl:mx-40 xl:mt-0 xl:flex xl:justify-center xl:gap-20 2xl:mb-0 2xl:min-h-[80vh]"
    >
      <div className={picContainerClass}>
        <Image
          src={profilePic}
          alt={`${profile.name} profile picture`}
          priority
          className="m-12 h-48 w-48 rounded-full border-[5px] border-white object-cover"
        />
      </div>

      <div className="self-center text-center">
        <p className="font-semibold">Hello I&apos;m</p>
        <h1 className="text-[2rem] font-bold sm:text-5xl">{profile.name}</h1>
        <p className="mb-4 text-xl font-semibold sm:text-[1.75rem]">
          {profile.role}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4 sm:flex-nowrap">
          <ButtonLink href={profile.cvUrl} newTab>
            Download CV
          </ButtonLink>
          <ButtonLink href="#contact" variant="solid">
            Contact Info
          </ButtonLink>
        </div>

        <div className="mt-4 flex justify-center gap-4">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="My LinkedIn profile"
          >
            <Image src={linkedinIcon} alt="" className={iconClass} />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="My GitHub profile"
          >
            <Image src={githubIcon} alt="" className={iconClass} />
          </a>
        </div>
      </div>
    </section>
  );
}
