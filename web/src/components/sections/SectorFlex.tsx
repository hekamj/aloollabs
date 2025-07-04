import { cn } from "@/lib/utils";

interface SectorFlexProps {
  overheadlabel?: string;
  heading?: string;
  subheading?: string;
  image?: string;
  items?: Array<SectorFlexItemProps>;
}

interface SectorFlexItemProps {
  icon?: string;
  title?: string;
  subtitle?: string;
}

const SectorFlex = ({
  overheadlabel,
  heading,
  subheading,
  image,
  items = [],
}: SectorFlexProps) => {
  const leftItems = items.slice(0, 2);
  const rightItems = items.slice(2, 6);

  return (
    <div className="mx-auto py-20 px-4 text-center">
      {/* Top Section */}
      {overheadlabel && (
        <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wide">
          {overheadlabel}
        </p>
      )}

        {heading && (
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 mx-auto max-w-2xl leading-tight">
            {heading}
        </h2>
        )}

        {subheading && (
        <p className="text-base md:text-lg text-muted-foreground mb-12 mx-auto max-w-xl leading-relaxed">
            {subheading}
        </p>
        )}


      {/* 3 Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 items-center py-6 gap-10">
        {/* Left Column */}
        <div className="flex flex-col items-end gap-8">
          {leftItems.map((item, idx) => (
            <div key={idx} className="max-w-xs text-right">
              {item.icon && (
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-10 h-10 mb-2 ml-auto"
                />
              )}
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Middle Column (Image) */}
        <div className="flex justify-center">
          {image && (
            <img
              src={image}
              alt="Sector Image"
              className="max-w-full h-80 opacity-80 "
            />
          )}
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-start gap-8">
          {rightItems.map((item, idx) => (
            <div key={idx} className="max-w-xs text-left">
              {item.icon && (
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-10 h-10 mb-2"
                />
              )}
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectorFlex;
