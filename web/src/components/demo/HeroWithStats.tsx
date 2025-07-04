import { Button } from "../ui/button";
import DynamicIcon from "@/utils/DynamicIcon";
import { Separator } from "../ui/separator";

interface HeroWithStatsProps {
  heading?: string;
  subheading?: string;
  image?: string;
  primary_label?: string;
  primary_url?: string;
  secondary_label?: string;
  secondary_url?: string;
  items?: Array<HeroWithStatsItemProps>;
}

interface HeroWithStatsItemProps {
  icon?: string;
  label?: string;
  value?: string;
}

const HeroWithStats = ({
  heading,
  subheading,
  image,
  primary_label,
  primary_url,
  secondary_label,
  secondary_url,
  items = [],
}: HeroWithStatsProps) => {
  return (
    <section className="bg-amber-800/5  md:py-24 lg:py-10 px-4 md:px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-6">
              {/* Image */}
              {image && (
          <div className="flex w-full justify-center lg:w-1/2 lg:justify-start">
            <div className="relative w-full max-w-[600px] aspect-square">
              <img
                src={image}
                alt="Hero"
                className="rounded-lg shadow-xl object-cover w-full h-full"
              />
            </div>
          </div>
        )}
        {/* Text Content */}
        <div className="flex w-full flex-col items-start lg:w-1/2">
        
              <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-px bg-primary border-1 border-primary"></div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">
                    About Us
                  </p>
                  </div>
                    
  
          {heading && (
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground sm:text-3xl md:text-3xl">
              {heading}
            </h2>
          )}

          {subheading && (
            <p className="mb-10 max-w-[60rem] text-base text-muted-foreground">
              {subheading}
            </p>
          )}

          <div className="mb-8 flex flex-col justify-start gap-4 sm:flex-row">
            {primary_url && primary_label && (
              <a href={primary_url}>
                <Button className="w-full sm:w-auto">{primary_label}</Button>
              </a>
            )}
            {secondary_url && secondary_label && (
              <a href={secondary_url}>
                <Button variant="outline" className="w-full sm:w-auto">
                  {secondary_label}
                </Button>
              </a>
            )}
          </div>
          <Separator className="mb-6"/>

          {/* Stats Grid */}
          {items.length > 0 && (
            <div className="grid w-full grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-64 gap-y-10">
              {items.map((item, idx) => (
                <div key={idx} className="w-full">
                  {item.icon && (
                    <DynamicIcon
                      name={item.icon}
                      className="mb-4 h-8 w-8 text-primary"
                    />
                  )}
                  <div className="mb-1 text-xl font-semibold text-foreground sm:text-xl">
                    {item.value}
                  </div>
                  <div className="text-base leading-6 text-muted-foreground">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

  
      </div>
    </section>
  );
};

export default HeroWithStats;
