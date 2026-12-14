import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

import { Container } from "@/components/shared/container";

import FooterNavigation from "./FooterNavigation";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/dotskills/",
    icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dotskills",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dotskillsit",
    icon: FaInstagram,
  },
];

export default function PublicFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* Company Information */}
          <div className="space-y-6">
            <div>
              <Link
                href="/"
                className="text-3xl font-bold text-primary-foreground"
              >
                DotSkills
              </Link>

              <p className="mt-4 max-w-md text-sm leading-7 text-primary-foreground/80">
                DotSkills is a software development and digital marketing
                company based in Dhaka, Bangladesh. We build custom software,
                websites and mobile apps, and help businesses grow through SEO
                and digital marketing.
              </p>
            </div>

            <div className="space-y-4 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-3">
                <MapPin className="size-5 text-secondary" />
                <span>Dhaka, Bangladesh</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-5 text-secondary" />
                <a
                  href="mailto:dotskills.suport@gmail.com"
                  className="transition-colors hover:text-secondary"
                >
                  dotskills.suport@gmail.com

                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="size-5 text-secondary" />
                <a
                  href="tel:+8801577697124"
                  className="transition-colors hover:text-secondary"
                >
                  +880 1577-697124
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="rounded-lg border border-primary-foreground/10 bg-primary-foreground/5 p-2 text-primary-foreground/80 transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                  >
                    <Icon className="size-5" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Footer Navigation */}
          <FooterNavigation />
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-6 text-sm text-primary-foreground/70 md:flex-row">
          <p>
            © {new Date().getFullYear()} DotSkills. All rights reserved.
          </p>

          {/* <p>Built with ❤️ using Next.js & Tailwind CSS.</p> */}
        </div>
      </Container>
    </footer>
  );
}