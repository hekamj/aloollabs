import React from "react";
import {
  BrainCogIcon,
  PackageIcon,
  ThumbsUpIcon,
  TrophyIcon,
  UsersIcon,
  ZapIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface IconGridProps {
  heading?: string;
  sub_heading?: string;
  items?: Array<IconGridItemProps>;
}

interface IconGridItemProps {
  icon?: string;
  title?: string;
  subtitle?: string;
}

// Map of icon names to Lucide components
const iconMap: Record<string, React.ElementType> = {
  BrainCogIcon,
  PackageIcon,
  ThumbsUpIcon,
  TrophyIcon,
  UsersIcon,
  ZapIcon,
};

const IconGrid = ({ heading, sub_heading, items = [] }: IconGridProps) => {
  // Split items into two columns
  const half = Math.ceil(items.length / 2);
  const col1 = items.slice(0, half);
  const col2 = items.slice(half);

  return (
    <section className="w-full bg-background py-20 md:py-28 lg:py-36">
      <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px]">
        <div className="max-w-4xl mx-auto">
          {(heading || sub_heading) && (
            <header className="text-center mb-16">
              {heading && (
                <h2 className="scroll-m-20 text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
                  {heading}
                </h2>
              )}
              {sub_heading && (
                <p className="text-lg md:text-xl text-muted-foreground mt-2">
                  {sub_heading}
                </p>
              )}
            </header>
          )}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-14">
            {[col1, col2].map((column, i) => (
              <div key={i} className="space-y-8 lg:space-y-14">
                {column.map((item, idx) => {
                  const Icon = item.icon ? iconMap[item.icon] : null;
                  return (
                    <Card
                      key={idx}
                      className="flex items-start gap-5 p-6 md:p-8 bg-card/80 border border-border shadow-sm hover:shadow-lg transition-shadow"
                    >
                      {Icon && (
                        <Badge
                          variant="secondary"
                          className="rounded-full p-3 flex items-center justify-center h-14 w-14 text-primary bg-muted/60 shadow"
                        >
                          <Icon className="h-8 w-8" />
                        </Badge>
                      )}
                      <div className="flex-1 min-w-0">
                        {item.title && (
                          <h3 className="text-lg md:text-xl font-semibold mb-1">
                            {item.title}
                          </h3>
                        )}
                        {item.subtitle && (
                          <p className="text-base md:text-lg text-muted-foreground">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IconGrid;
