import { Link } from "react-router-dom";

interface HeroWithFeaturesProps {
    overheadlabel?: string;
    heading?: string;
    subheading?: string;
    image?: string;
    items?: Array<HeroWithFeaturesItemProps>;
  }
  
  interface HeroWithFeaturesItemProps {
    icon?: string;
    title?: string;
    subtitle?: string;
    primary_url?: string;
  }
  
  const HeroWithFeatures = ({
    overheadlabel,
    heading,
    subheading,
    image,
    items = [],
  }: HeroWithFeaturesProps) => {
    return (
      <section className="w-full py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-4">
            {overheadlabel && (
              <div className="flex items-center gap-2">
                  <div className="w-10 h-px bg-primary border-1 border-primary"></div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">
                  {overheadlabel}
                  </p>
                  </div>
                    )}
  
            {heading && (
              <h1 className="text-3xl font-bold text-foreground">{heading}</h1>
            )}
            {subheading && (
              <p className="text-base text-muted-foreground">{subheading}</p>
            )}
  
            {/* Feature Items */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {items.map((item, idx) => (
                <Link key={item.primary_url} to={`/web/sectors/${item.primary_url}`} className="group block">
                <div key={idx} className="flex items-start gap-4">
                  {item.icon && (
                    <img
                      src={item.icon}
                      alt={`Feature ${idx}`}
                      className="w-10 h-10 object-contain"
                    />
                  )}
                  <div>
                    {item.title && (
                      <p className="text-lg font-semibold text-foreground hover:text-primary hover:underline">
                        {item.title}
                      </p>
                    )}
                    {item.subtitle && (
                      <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                    )}
                  </div>
                </div>
                </Link>
              ))} 
              
            </div>
          </div>
  
          {/* Right Image */}
          {image && (
            <div className="relative group">
              <img
                src={image}
                alt="Hero"
                className="w-full h-auto max-h-[500px] rounded-xl object-cover transition duration-500 transform group-hover:scale-105 group-hover:brightness-110 shadow-lg"
              />
            </div>
          )}
        </div>
      </section>
    );
  };
  
  export default HeroWithFeatures;
  