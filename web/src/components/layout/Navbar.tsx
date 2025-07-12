"use client";

import * as React from "react";
import { Link }from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";


// Define interfaces for navigation items
interface NestedItem {
  name: string;
  href: string;
}

interface SubItem {
  name: string;
  href?: string; // Optional because it might have nested items
  items?: NestedItem[]; // Optional nested items
}

interface NavItem {
  name: string;
  href?: string; // Optional because it might have sub-items
  items?: SubItem[]; // Optional sub-items
}

// Navigation data with proper typing
const navigation: NavItem[] = [
  { name: "Home", href: "/home" },
  { name: "Who we are", href: "/about" },
  
  {
    name: "What we do",
    items: [
      { name: "Education & Protection", href: "/sectors/education" },
      { name: "Food Security & Livelihood", href: "/sectors/livelihood" },
      { name: "WASH & ESNFI", href: "/sectors/wash" },
      { name: "Health & Nutrition", href: "/sectors/health" },
    //   {
    //     name: "Creative Tools",
    //     items: [
    //       { name: "Marketing CRM", href: "/tools/crm" },
    //       { name: "Sign up forms", href: "/tools/forms" },
    //       { name: "Segmentation", href: "/tools/segmentation" },
    //       { name: "Dynamic content", href: "/tools/dynamic-content" },
    //       { name: "A/B Testing", href: "/tools/ab-testing" },
    //       { name: "Behavioral targeting", href: "/tools/targeting" },
    //       { name: "Integrations", href: "/tools/integrations" },
    //     ],
    //   },

    ],
  },
  {
    name: "Resources",
    items: [
      { name: "Our Impact", href: "/our-impact" },
      { name: "Blogs", href: "/blog" },
      { name: "Publications", href: "/publications" },


    ],
  },
  // { name: "Our Impact", href: "/our-impact" },
  // { name: "Publications", href: "/publications" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center space-x-2">
              <img src={'/aid-main.png'} className="h-[60px] w-auto" />
          </Link>
            </div>

            <div className="flex items-center gap-6">
            <nav>
              <ul className="flex items-center gap-4">
                {navigation.map((item) => (
                  <li key={item.name}>
                    {item.items ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="flex items-center gap-1 p-2"
                          >
                            {item.name}
                            <ChevronDown className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {item.items.map((subItem) => (
                            <React.Fragment key={subItem.name}>
                              {subItem.items ? (
                                <DropdownMenuSub>
                                  <DropdownMenuSubTrigger className="flex items-center cursor-pointer justify-between">
                                    {subItem.name}
                                  </DropdownMenuSubTrigger>
                                  <DropdownMenuPortal>
                                    <DropdownMenuSubContent>
                                      {subItem.items.map((nestedItem) => (
                                        <DropdownMenuItem
                                          key={nestedItem.name}
                                          asChild
                                        >
                                          <Link to={`/web${nestedItem.href}`}>
                                            {nestedItem.name}
                                          </Link>
                                        </DropdownMenuItem>
                                      ))}
                                    </DropdownMenuSubContent>
                                  </DropdownMenuPortal>
                                </DropdownMenuSub>
                              ) : (
                                <DropdownMenuItem asChild>
                                  <Link to={`/web${subItem.href!}`} className="cursor-pointer">
                                    {subItem.name}
                                  </Link>
                                </DropdownMenuItem>
                              )}
                            </React.Fragment>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <Link
                        to={`/web${item.href!}`}
                        className="p-2 text-lg font-medium text-foreground transition-colors cursor-pointer hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              
            </nav>
            <Button asChild>
              <Link to="/web/donate">Donate</Link>
            </Button>
            </div>
          </div>

          
           
          </div>
        

    </header>
  );
}