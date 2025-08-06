import { Link } from "react-router-dom";
import { useFrappeGetDoc } from "frappe-react-sdk";
import DynamicIcon from "@/utils/DynamicIcon";
import { FooterSkeleton } from "./FooterSkeleton";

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





export function Footer() {
  const { data,isLoading } = useFrappeGetDoc("Site Settings", "Site Settings");
  const socials = data?.socials || [];

  if (isLoading || !data) return <FooterSkeleton />;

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
    <footer className={`bg-${data.footer_bg || "primary"}`}>
      <div className="mx-auto max-w-7xl px-8 sm:px-6 lg:px-8">
        <div className="py-12">
          <div className=" grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-3">
            {/* Company Info Section */}
            <div className=" space-y-8 mb-6">
              <div className=" flex items-center">
                {data?.footer_logo && (
                  <img src={data.footer_logo} alt={data.app_name || ""} className="h-auto max-h-[110px] w-auto brightness-0 invert" />
                )}
               
              </div>
              {data?.footer_description && (
                <p className="text-sm text-white leading-relaxed">
                  {data.footer_description}
                </p>
              )}
            </div>
           
            <div className="grid grid-cols-2  gap-3 sm:grid-cols-2  lg:grid-cols-4">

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
                        className="text-sm text-white hover:text-black transition-colors duration-200"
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
                        className="text-sm text-white hover:text-black transition-colors duration-200"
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
        </div>

        {/* Bottom Section with Social Icons */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-200">
             © {new Date().getFullYear()} {data?.app_name || ""}. All rights reserved.
            </p>
  
            <div className="flex space-x-6">
              {socials.map((item: { url: string; platform: string; icon: string }, index: number) => (
                <a
                  key={index}
                  href={item.url}
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                  aria-label={item.platform}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <DynamicIcon name={item.icon} className="flex-shrink-0 w-6 h-6 text-white" />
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
