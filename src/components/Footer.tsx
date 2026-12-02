import { profile } from "@/data/portfolio";
import { NavLinks } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="mx-4 min-h-[40vh] sm:min-h-[26vh]">
      <nav className="mb-8 flex h-fit items-center justify-around sm:mb-0 sm:h-[17vh]">
        <NavLinks />
      </nav>
      <p className="text-center">
        Copyright &copy; {new Date().getFullYear()} {profile.name}. All Rights
        Reserved.
      </p>
    </footer>
  );
}
