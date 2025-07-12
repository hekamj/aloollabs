import { Link } from "react-router-dom";
import { useFrappeGetDoc } from "frappe-react-sdk";
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

interface FooterItem {
  label: string;
  url: string;
  parent_label?: string;
}

interface GroupedFooterItems {
  [key: string]: {
    label: string;
    children: FooterItem[];
  };
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  {
    icon: <Facebook className="h-5 w-5" />,
    href: "https://www.facebook.com/aloolcreative",
    label: "Facebook"
  },
  {
    icon: <Twitter className="h-5 w-5" />,
    href: "#",
    label: "Twitter"
  },
  {
    icon: <Instagram className="h-5 w-5" />,
    href: "#",
    label: "Instagram"
  },
  {
    icon: <Linkedin className="h-5 w-5" />,
    href: "#",
    label: "LinkedIn"
  },
  {
    icon: <Github className="h-5 w-5" />,
    href: "#",
    label: "GitHub"
  }
];

export function Footer() {
  const { data, error } = useFrappeGetDoc("Site Settings", "Site Settings");

  // Group footer items
  const groupFooterItems = (items: FooterItem[] = []): { standalone: FooterItem[], grouped: GroupedFooterItems } => {
    const result: { standalone: FooterItem[], grouped: GroupedFooterItems } = {
      standalone: [],
      grouped: {}
    };

    items.forEach(item => {
      if (!item.parent_label) {
        // Standalone footer item
        if (item.label && item.url) {
          result.standalone.push(item);
        }
      } else {
        // Grouped item under a section
        if (!result.grouped[item.parent_label]) {
          result.grouped[item.parent_label] = {
            label: item.parent_label,
            children: []
          };
        }
        result.grouped[item.parent_label].children.push(item);
      }
    });

    return result;
  };

  const { standalone, grouped } = groupFooterItems(data?.footer_items || []);

  return (
    <footer className="bg-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Company Info Section */}
            <div className="space-y-8">
              <div className="flex items-center">
                {data?.footer_logo && (
                  <img src={data.footer_logo} alt={data.app_name || ""} className="h-auto max-h-[110px] w-auto brightness-0 invert" />
                )}
               
              </div>
              {data?.footer_description && (
                <p className="text-sm text-gray-400 leading-relaxed">
                  {data.footer_description}
                </p>
              )}
            </div>

            {/* Grouped Sections */}
            {Object.entries(grouped).map(([sectionLabel, section]) => (
              <div key={sectionLabel}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  {sectionLabel}
                </h3>
                <ul className="mt-3 space-y-3">
                  {section.children.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.url}
                        className="text-sm text-gray-400 hover:text-primary transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Standalone Links Section (if any) */}
            {standalone.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                  Quick Links
                </h3>
                <ul className="mt-3 space-y-3">
                  {standalone.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.url}
                        className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section with Social Icons */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
             © {new Date().getFullYear()} {data?.app_name || ""}. All rights reserved.
            </p>
            
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
