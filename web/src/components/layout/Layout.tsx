import React, { useState, useEffect } from "react";
import { useFrappeGetDoc } from "frappe-react-sdk"; // Assuming you're using this hook
import { ScrollArrow } from "../layout/ScrollArrow";
// import PrimaryNavbar from "../layout/PrimaryNavbar"; 
// import PrimaryFooter from "../layout/PrimaryFooter"; 
import Nav1 from "./Navbar";
import Footer from "./Footer";


interface LayoutProps {
  children: React.ReactNode; // The content that will be displayed inside the layout
}

// Utility function to format the template name (capitalize each word and remove spaces)
const formatTemplateName = (templateName: string) => {
  return templateName
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  // States to store the Navbar and Footer components
  const [NavbarComponent, setNavbarComponent] = useState<React.FC | null>(null);
  const [FooterComponent, setFooterComponent] = useState<React.FC | null>(null);
  

  // Fetch web settings from Frappe
  const { data: webSettings} = useFrappeGetDoc("Site Settings", "Site Settings");

  useEffect(() => {
    const loadComponents = async () => {
      // Set default components (PrimaryNavbar and PrimaryFooter)
      setNavbarComponent(() => Nav1);
      setFooterComponent(() => Footer);

      if (webSettings) {
        const { navbar_template, footer_template } = webSettings;

        // Dynamically import the Navbar component
        if (navbar_template) {
          const formattedNavbarTemplate = formatTemplateName(navbar_template);
          try {
            const NavbarModule = await import(`../layout/${formattedNavbarTemplate}.tsx`);
            setNavbarComponent(() => NavbarModule.default);
          } catch (error) {
            console.error(`Error loading navbar template: ${formattedNavbarTemplate}`, error);
          }
        }

        // Dynamically import the Footer component
        if (footer_template) {
          const formattedFooterTemplate = formatTemplateName(footer_template);
          try {
            const FooterModule = await import(`../layout/${formattedFooterTemplate}.tsx`);
            setFooterComponent(() => FooterModule.default);
          } catch (error) {
            console.error(`Error loading footer template: ${formattedFooterTemplate}`, error);
          }
        }
      }
    };

    loadComponents();
  }, [webSettings]);

  
  // Render the layout with dynamically loaded Navbar and Footer components
  return (
    <div className=" min-h-screen  mx-auto flex flex-col">
      {/* Navbar */}
      {NavbarComponent && <NavbarComponent />}
        {/* <Navbar/> */}
      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      {FooterComponent && <FooterComponent />}
      <ScrollArrow />
    </div>
  );
};

export default Layout;
