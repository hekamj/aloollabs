import React from "react";
import { ChevronRightIcon } from "lucide-react";
import DynamicIcon from "@/utils/DynamicIcon";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


// Define the interface for each item
interface FeaturesListItem {
  title: string;
  content: string;
  icon?: string;
  primary_url?: string;
  primary_label?: string;
}

// Define the interface for the props
interface FeaturesListProps {
  header?: string;
  subtitle?: string;
  
  link_url?: string;
  link_label?: string;
  items: FeaturesListItem[];
  type: "Style 1" | "Style 2" | "Style 3" | "Style 4" | "Style 5" | "Style 6" | "Style 7" ; // Select field to choose between the styles
 
}

const FeaturesList: React.FC<FeaturesListProps> = ({
  header,
  subtitle,
  link_url,
  link_label,
  items,
  type,
 
}) => {
  return (
    <>
      {/* Conditionally render styles based on the selected type */}
      {(() => {
        switch (type) {
          case "Style 1":
            return (
              <Style1
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );
          case "Style 2":
            return (
              <Style2
                items={items}
                header={header}
                subtitle={subtitle}
                link_url={link_url}
                link_label={link_label}
              />
            );
          case "Style 3":
            return (
              <Style3
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );
          case "Style 4":
            return (
              <Style4
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );
          case "Style 5":
            return (
              <Style5
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );
          case "Style 6":
            return (
              <Style6
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );

          case "Style 7":
            return (
              <Style7
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );
          default:
            return (
              <Style1
                items={items}
                header={header}
                subtitle={subtitle}
              />
            );
        }
      })()}
    </>
  );
};

// Style 1 - Previous style
const Style1: React.FC<{
  items: FeaturesListItem[];
  header?: string;
  subtitle?: string;
}> = ({ items, header, subtitle }) => {
  return (
    <div className=" py-2 lg:py-2">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 items-center gap-2">
        {/* Header and Subtitle */}
        {header && (
          <div className="col-span-full text-center mb-8 p-5">
            <h2 className="text-3xl font-bold">{header}</h2>
            {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
          </div>
        )}
        {items.map((item, index) => {
          return (
            <a
              key={index}
              href={item.primary_url || "#"}
              className="group flex flex-col justify-center hover:bg-primary/10 rounded-lg p-4 md:p-7"
            >
              {/* Icon */}
              <div className="flex justify-center items-center w-12 bg-primary/10 h-12 border rounded-lg">
                {item.icon && (
                  <DynamicIcon name={item.icon} className="flex-shrink-0 w-6 h-6 text-primary" />
                )}
              </div>

              {/* Content */}
              <div className="mt-5">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.content}</p>

                {/* Link */}
                {item.primary_label && (
                  <span className="mt-2 inline-flex items-center gap-x-1.5 text-sm decoration-2 group-hover:underline font-medium">
                    {item.primary_label}
                    <ChevronRightIcon className="flex-shrink-0 w-4 h-4" />
                  </span>
                )}
              </div>
            </a>
          );
        })} 
      </div>
    </div>
  );
};

// Style 2 - Last style you provided
const Style2: React.FC<{
  items: FeaturesListItem[];
  header?: string;
  subtitle?: string;
  link_url?: string;
  link_label?: string;
}> = ({ items, header, subtitle, link_url, link_label }) => {
  return (
    <div className="p-6 py-8 lg:py-8">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left column for header, subtitle, and link */}
        <div className="lg:w-3/4">
        
          {header && (
            <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0">
              {header}
            </h2>
          )}
          {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
          {link_url && link_label && (
            <p className="mt-5">
              <a
                className="inline-flex items-center gap-x-1 group font-medium hover:underline underline-offset-4"
                href={link_url}
              >
                {link_label}
                <ChevronRightIcon className="flex-shrink-0 w-4 h-4 transition ease-in-out group-hover:translate-x-1" />
              </a>
            </p>
          )}
          
        </div>
        

        {/* Right column for items */}
        <div className="space-y-6 lg:space-y-10">
          
          {items.map((item, index) => {
            return (
              
              <div className="flex" key={index}>
                
                {/* Icon */}
                <span className="flex-shrink-0 inline-flex justify-center items-center w-[46px] h-[46px] rounded-full border bg-primary text-primary-foreground">
                  {item.icon && (
                    <DynamicIcon name={item.icon} className="flex-shrink-0 w-5 h-5" />
                  )}
                </span>
                <div className="ms-5 sm:ms-8">
                  <h3 className="text-base sm:text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.content}</p>
                  {item.primary_url && item.primary_label && (
                    <a
                      href={item.primary_url}
                      className="inline-flex items-center gap-x-1 group font-medium hover:underline underline-offset-4 mt-2"
                    >
                      {item.primary_label}
                      <ChevronRightIcon className="flex-shrink-0 w-4 h-4 transition ease-in-out group-hover:translate-x-1" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Style 3 - Stacked Cards
const Style3: React.FC<{
  items: FeaturesListItem[];
  header?: string;
  subtitle?: string;
}> = ({ items, header, subtitle }) => {
  return (
    <div className="container py-8 lg:py-8">
      {header && (
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">{header}</h2>
          {subtitle && (
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto break-words whitespace-pre-line">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1 md:gap-3 ">
        {items.map((item, index) => {
          return (
            <Card key={index} className="hover:shadow-xl hover:shadow-primary/10  backdrop-blur-md hover:scale-105 transition-transform duration-300">
              <CardHeader className="pb-4 flex-row items-center gap-4">
                <div className="inline-flex justify-center items-center w-[62px] h-[62px] rounded-full border-2 bg-primary">
                  {item.icon && (
                    <DynamicIcon name={item.icon} className="w-6 h-6 text-primary-foreground" />
                  )}
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>{item.content}</CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const Style4: React.FC<{ items: FeaturesListItem[]; header?: string; subtitle?: string }> = ({ items, header, subtitle }) => {
  return (
    <div className="py-10 bg-gray-900 text-white text-center">
      {header && <h2 className="text-4xl font-bold mb-4">{header}</h2>}
      {subtitle && <p className="text-lg text-gray-400 mb-8">{subtitle}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto auto-rows-[200px] grid-flow-dense">
        {items.map((item, index) => (
          <Card
            key={index}
            className={`p-6 bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition duration-300 
            ${index % 5 === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"}`}
          >
            <CardHeader className="flex flex-col items-center">
              {item.icon && <DynamicIcon name={item.icon} className="w-12 h-12 text-primary mb-4" />}
              <CardTitle className="text-2xl font-semibold">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">{item.content}</p>
              {item.primary_label && (
                <a href={item.primary_url || "#"} className="mt-4 inline-block text-primary font-medium hover:underline">
                  {item.primary_label}
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Style 5 - Modern Masonry with Glass Effect
const Style5: React.FC<{ items: FeaturesListItem[]; header?: string; subtitle?: string }> = ({ items, header, subtitle }) => {
  return (
    <div className="relative py-12 px-4 overflow-hidden">
      {/* Background with blur effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-primary/15 -z-10" />
      <div className="absolute inset-0 bg-grid-white/10 -z-10" />

      {/* Content container */}
      <div className="max-w-7xl mx-auto">
        {/* Header section */}
        {header && (
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {header}
            </h2>
            {subtitle && (
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {items.map((item, index) => (
            <div
              key={index}
              className={`group p-6 rounded-2xl backdrop-blur-sm border border-border/50 
                bg-gradient-to-br from-card/50 to-card/30 hover:from-primary/10 hover:to-primary/5
                transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-xl
                ${index % 4 === 1 ? 'md:col-span-2 row-span-1' : ''}`}
            >
              <div className="h-full flex flex-col">
                {/* Icon with animated background */}
                {item.icon && (
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full transform group-hover:scale-110 transition-transform duration-300" />
                    <div className="relative">
                      <DynamicIcon
                        name={item.icon}
                        className="w-12 h-12 text-primary transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>
                )}

                {/* Content */}
                <h3 className="text-2xl font-semibold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground/90 flex-grow mb-6">{item.content}</p>

                {/* Link with hover effect */}
                {item.primary_label && (
                  <a
                    href={item.primary_url || '#'}
                    className="inline-flex items-center text-primary font-medium group/link gap-2 hover:gap-3 transition-all duration-300"
                  >
                    {item.primary_label}
                    <ChevronRightIcon className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
// input 
// Style 6 - Modern Features Grid
const Style6: React.FC<{ items: FeaturesListItem[]; header?: string; subtitle?: string }> = ({ items, header, subtitle }) => {
  // Split items into sections
  const okrItems = items.slice(0, 2);
  const meetingItems = items.slice(2, 4);
  const updateItems = items.slice(4, 6);

  return (
    <div className="relative py-12 px-4 overflow-hidden bg-gradient-to-br from-background via-background/95 to-background">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-grid-white/10 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header section with gradient text */}
        {header && (
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-primary/10 text-primary text-sm font-medium">
              {subtitle || "BOOST YOUR PRODUCTIVITY"}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {header}
            </h2>
          </div>
        )}

        {/* Features grid with modern card design */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* OKRs & Goals Section */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4">{okrItems[0]?.title || "OKRs & Goals"}</h3>
              <p className="text-muted-foreground text-sm mb-4">{okrItems[0]?.content || "Track your objectives and key results with our intuitive dashboard."}</p>
              
              <div className="space-y-4">
                {okrItems.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg bg-background/50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <DynamicIcon name={item.icon || "Target"} className="w-5 h-5 text-primary" />
                        <span className="font-medium">{item.title}</span>
                      </div>
                      <span className="text-sm text-primary">{Math.floor(Math.random() * 30 + 70)}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-border/30 overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${Math.floor(Math.random() * 30 + 70)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1:1 Meetings Section */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4">{meetingItems[0]?.title || "1:1 Meetings"}</h3>
              <p className="text-muted-foreground text-sm mb-4">{meetingItems[0]?.content || "Schedule and manage your one-on-one meetings efficiently."}</p>
              
              <div className="space-y-4">
                {meetingItems.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg bg-background/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <DynamicIcon name={item.icon || "Users"} className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{new Date().toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <DynamicIcon name="Clock" className="w-4 h-4" />
                      <span>30 min</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Updates Section */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4">{updateItems[0]?.title || "Team Updates"}</h3>
              <p className="text-muted-foreground text-sm mb-4">{updateItems[0]?.content || "Stay informed with real-time team updates and progress."}</p>
              
              <div className="space-y-4">
                {updateItems.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg bg-background/50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <DynamicIcon name={item.icon || "MessageSquare"} className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium">{item.title}</span>
                      </div>
                      <DynamicIcon name="Smile" className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">{item.content}</p>
                    {item.primary_label && (
                      <div className="mt-3 flex items-center gap-2 text-sm text-primary">
                        <DynamicIcon name="ArrowRight" className="w-4 h-4" />
                        <span>{item.primary_label}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Style7: React.FC<{
  items: FeaturesListItem[];
  header?: string;
  subtitle?: string;
}> = ({ items, header, subtitle }: { items: FeaturesListItem[]; header?: string; subtitle?: string }) => {
  return (
    <div className="py-12 bg-gray-900 text-white">
      {header && (
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold">{header}</h2>
          {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {items.map((item, index) => {
          return (
            <Card key={index}>
              <CardHeader className="pb-4 flex-row items-center gap-4">
                <div className="inline-flex justify-center items-center w-[62px] h-[62px] rounded-full border-2 bg-primary">
                  {item.icon && (
                    <DynamicIcon name={item.icon} className="w-6 h-6 text-primary-foreground" />
                  )}
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>{item.content}</CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default FeaturesList;
