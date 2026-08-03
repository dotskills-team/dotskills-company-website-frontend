import Link from "next/link";

import { FOOTER_NAVIGATION } from "@/config/footer-navigation";

export default function FooterNavigation() {
  return (
    <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
      {FOOTER_NAVIGATION.map((section) => (
        <div key={section.title}>
          <h3 className="mb-5 text-lg font-semibold text-primary-foreground">
            {section.title}
          </h3>

          <ul className="space-y-3">
            {section.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-primary-foreground/75 transition-colors duration-300 hover:text-secondary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}