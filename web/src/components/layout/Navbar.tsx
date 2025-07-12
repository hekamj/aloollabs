"use client";

import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFrappeGetDoc } from "frappe-react-sdk";
import { buildNavigation } from "@/lib/buildNavigation";
import { cn } from "@/lib/utils";

interface NestedItem {
  name: string;
  href: string;
}

interface SubItem {
  name: string;
  href?: string;
  items?: NestedItem[];
}

interface NavItem {
  name: string;
  href?: string;
  items?: SubItem[];
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { data } = useFrappeGetDoc("Site Settings", "Site Settings");

  const navigation: NavItem[] = React.useMemo(() => {
    return buildNavigation(data?.top_bar_items || []);
  }, [data]);

  // Match active state
  const isActive = (href?: string): boolean =>
    !!href && pathname.startsWith(`/web${href}`);

  const isAnyChildActive = (item: NavItem) =>
    item.href && isActive(item.href) ||
    item.items?.some((sub) => isActive(sub.href) || sub.items?.some(n => isActive(n.href)));

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
            {data?.app_logo && (
                <img src={data.app_logo} alt={data.app_name || ""} className="h-[50px]  w-auto" />
              )}
              
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
            <nav>
  <ul className="flex items-center gap-4">
    {navigation.map((item) => {
      const active = isAnyChildActive(item);
      return (
        <li key={item.name} className="relative group">
          {item.items ? (
            <>
              <Button
                variant="ghost"
                className={cn(
                  "flex items-center gap-1 p-1 text-base font-medium transition-colors",
                  active ? "text-primary" : "text-foreground"
                )}
              >
                {item.name}
                <ChevronDown className="size-4" />
              </Button>

              <div className="absolute left-0 top-full hidden group-hover:flex flex-col min-w-[200px] rounded-md border bg-popover py-2 shadow-md z-50">
                {item.items.map((subItem) => (
                  <Link
                    key={subItem.name}
                    to={`/web${subItem.href}`}
                    className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                  >
                    {subItem.name}
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <Link
              to={`/web${item.href!}`}
              className={cn(
                "p-1  font-medium transition-colors hover:text-primary",
                active ? "text-primary" : "text-foreground"
              )}
            >
              {item.name}
            </Link>
          )}
        </li>
      );
    })}
  </ul>
</nav>

              <Button asChild>
                <Link to="/web/donate">Donate</Link>
              </Button>
            </div>

            {/* Mobile Nav Toggle */}
            <Button
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <Menu />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t bg-background px-4 py-4">
            <ul className="flex flex-col gap-2">
              {navigation.map((item) => {
                const active = isAnyChildActive(item);
                return (
                  <li key={item.name}>
                    <div>
                    <Link
                      to={item.href ? `/web${item.href}` : "#"}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block py-2 font-medium transition-colors",
                        active ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.name}
                    </Link>

                      {item.items && (
                        <ul className="pl-4">
                          {item.items.map((subItem) => (
                            <li key={subItem.name}>
                         <Link
                            to={subItem.href ? `/web${subItem.href}` : "#"}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm text-muted-foreground hover:text-primary"
                          >
                            {subItem.name}
                          </Link>


                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
              <li>
                <Link
                  to="/web/donate"
                  className="block py-2 font-semibold text-primary"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Push content below fixed nav */}
      <div className="h-16" />
    </>
  );
}
