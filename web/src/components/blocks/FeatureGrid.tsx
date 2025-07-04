interface FeatureGridProps {
    heading?: string;
    columns?: string;

    items?: Array<FeatureGridItemProps>;
  }
  
  interface FeatureGridItemProps {
    overheadlabel?: string;
    title?: string;
    subtitle?: string;
    icon?: string;
  }
  
  const FeatureGrid = ({
    heading,
    columns = "3",
    items = [],
  }: FeatureGridProps) => {
    const columnClass = `grid-cols-1 sm:grid-cols-2 md:grid-cols-${columns}`;
  
    return (
      <section className="w-full py-16 ">
        <div className="container mx-auto px-4 space-y-8 text-center">
          
          {/* Heading */}
          {heading && (
            <h2 className="text-3xl font-bold text-foreground">{heading}</h2>
          )}
  
          {/* Feature Grid */}
          <div className={`grid gap-8 ${columnClass} text-left`}>
            {items.map((item, idx) => (
              <div
                key={idx}
                className="p-6  "
              >
               {item.overheadlabel && (
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-px bg-primary border-1 border-primary"></div>
                        <p className="text-sm text-primary font-medium uppercase tracking-wider">
                        {item.overheadlabel}
                        </p>
                    </div>
                    )}

                {item.title && (
                  <h3 className="text-2xl font-bold text-foreground">
                    {item.title}
                  </h3>
                )}
                {item.subtitle && (
                  <p className="mt-2 text-lg text-muted-foreground">{item.subtitle}</p>
                )}
                {/* Optional Icon */}
          {item.icon && (
            <div className="flex justify-center">
              <img src={item.icon} alt="Icon" className="h-12 w-12 object-contain" />
            </div>
          )}
  
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default FeatureGrid;
  