import { useFrappeGetDocList } from "frappe-react-sdk";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { Marquee } from "@/components/extensions/marquee";
import { cn } from "@/lib/utils";
import { Skeleton } from "../ui/skeleton";


interface LogoGridProps {
  heading?: string;
  subheading?: string;
  items?: Array<LogoGridItemProps>;
    /**
   * Whether to pause the animation on hover
   * @default true
   */
    pauseOnHover?: boolean;
    /**
     * Whether to reverse the animation direction
     * @default false
     */
    reverse?: boolean;
    /**
     * The speed of the marquee animation (in seconds)
     * @default 50
     */
    speed?: number;
    /**
     * Whether to show a background for the logo grid
     * @default false
     */
    showBackground?: boolean;
}

interface LogoGridItemProps {
  logo?: string;
  name?: string;
}

const LOGO_SIZE = "w-32 h-32";

const LogoGrid = ({ 
  heading, 
  subheading, 
  pauseOnHover = true,
  reverse = false,
  speed = 30,
  showBackground = false,
}: LogoGridProps) => {
  const { data, isLoading, error } = useFrappeGetDocList("Partner", {
    fields: ["name", "logo", "route", "published"],
    filters: [["published", "=", 1]],
    limit: 20,
    orderBy: {
      field: "modified",
      order: "desc",
    },
  });

  const logos = data?.map((item) => ({
    logo: item.logo,
    route: item.route,
  })) || [];

  return (
    <div
      className={cn(
        "container mx-auto px-4 py-12 rounded-xl",
        showBackground &&
          "bg-gradient-to-r from-primary/5 to-secondary/5 shadow-sm border border-border/30"
      )}
    >
      {/* Heading */}
      {heading && (
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
          {heading}
        </h2>
      )}

      {/* Subheading */}
      {subheading && (
        <p className="text-lg text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          {subheading}
        </p>
      )}
      {/* Logo Marquee */}
      <div className="relative w-full overflow-x-hidden">
         {/* Fading effect on the far sides */}
         <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none z-10"></div>
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none z-10"></div>

        <Marquee
            className="py-6"
            pauseOnHover={pauseOnHover}
            reverse={reverse}
            repeat={1}
            style={{ ["--duration" as string]: `${speed}s` }}
          >
                 
          {isLoading
            ? Array.from({ length: 12 }).map((_, idx) => (
                <Skeleton
                  key={idx}
                  className={`rounded ${LOGO_SIZE}`}
                />
              ))
              : logos.map((item, idx) => (
              <Link
              key={idx}
              to={item.route ? `/web/partners/${item.route}` : '#'}
              className={`flex items-center justify-center mx-6 p-3 rounded-xl group ${LOGO_SIZE}`}
            >
              {item.logo && (
                 <div className="w-32 h-32 flex items-center justify-center relative transition-all duration-300 p-4 overflow-hidden">
                <img
                  src={item.logo}
                  alt={`Logo ${idx}`}
                  className="max-w-full max-h-full object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              )}
            </Link>
          ))}
         </Marquee>
      </div>
      {/* <div className="max-w-full h-2 bg-primary border-1 border-primary"></div> */}
      <div className="mt-2 flex justify-center sm:mt-8">
          <Button variant="outline" className="w-full max-w-sm" asChild>
            <Link to={`/web/partners`}> View All Partners</Link>
          </Button>
        </div>
    </div>
   
  );
};

export default LogoGrid;
