import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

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
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* Company Information */}
          <div className="space-y-6">
            <div>
              <Link
                href="/"
                className="text-3xl font-bold text-emerald-600"
              >
                dotSkills
              </Link>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                dotSkills is a modern Learning Management System designed
                to help students, instructors and organizations build
                future-ready skills through quality education.
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <MapPin className="size-5 text-emerald-600" />
                <span>Dhaka, Bangladesh</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-5 text-emerald-600" />
                <a
                  href="mailto:hello@dotskills.com"
                  className="hover:text-emerald-600"
                >
                  hello@dotskills.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="size-5 text-emerald-600" />
                <a
                  href="tel:+8801700000000"
                  className="hover:text-emerald-600"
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
                    className="rounded-lg border border-slate-200 bg-white p-2 transition-all hover:border-emerald-600 hover:bg-emerald-600 hover:text-white"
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} dotSkills. All rights reserved.
          </p>

          <p>
            Built with ❤️ using Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}