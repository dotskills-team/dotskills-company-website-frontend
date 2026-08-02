import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

import { Container } from "@/components/shared/container";

import FooterNavigation from "./FooterNavigation";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: FaInstagram,
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: FaGithub,
  },
];

export default function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* Company Information */}
          <div className="space-y-6">
            <div>
              <Link
                href="/"
                className="text-3xl font-bold text-primary"
              >
                dotSkills
              </Link>

              <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                dotSkills is a modern Learning Management System designed
                to help students, instructors and organizations build
                future-ready skills through quality education.
              </p>
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <MapPin className="size-5 text-secondary" />
                <span>Dhaka, Bangladesh</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-5 text-secondary" />
                <a
                  href="mailto:hello@dotskills.com"
                  className="transition-colors hover:text-secondary"
                >
                  hello@dotskills.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="size-5 text-secondary" />
                <a
                  href="tel:+8801700000000"
                  className="transition-colors hover:text-secondary"
                >
                  +880 1700-000000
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
                    className="rounded-lg border border-border bg-card p-2 transition-all hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} dotSkills. All rights reserved.</p>

          <p>Built with ❤️ using Next.js & Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}