import { Button } from "../ui/button";

interface HeroGridProps {
  heading?: string;
  subheading?: string;
  primary_label?: string;
  primary_url?: string;
  items?: Array<HeroGridItemProps>;
}

interface HeroGridItemProps {
  image?: string;
}

const HeroGrid = ({
  heading,
  subheading,
  primary_label,
  primary_url,
  items = [],
}: HeroGridProps) => {
  const gridCols = items.length <= 1 ? "grid-cols-1" : "grid-cols-2";

  return (
    <section className="max-w-7xl mx-auto px-4 py-24">
      <div className="grid md:grid-cols-2 gap-12 items-top">
        {/* Image Grid - Left */}
        <div
          className={`grid gap-4 ${gridCols} ${
            items.length === 1 ? "h-72" : "auto-rows-fr"
          }`}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden aspect-[4/3] bg-muted shadow-md"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={`Hero ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              )}
            </div>
          ))}
        </div>

        {/* Content - Right */}
        <div className="text-left space-y-6">
          {heading && (
            <h1 className="text-4xl md:text-2xl font-extrabold text-foreground leading-tight">
              {heading}
            </h1>
          )}
          {subheading && (
            <p className="text-lg text-muted-foreground">{subheading}</p>
          )}
          {primary_url && primary_label && (
            <a href={primary_url}>
              <Button variant="default">{primary_label}</Button>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroGrid;
