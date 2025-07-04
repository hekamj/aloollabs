
 

    interface StatisticsProps {
            title?: string;
        subtitle?: string;
        columns?: string;

        stats?: Array<StatisticsItemProps>;
        }

        interface StatisticsItemProps {
                quantity?: string;
        description?: string;

        }
        
    const Statistics = ({ title, subtitle, columns = "2", stats }: StatisticsProps) => {
        const columnClass = `grid-cols-1 sm:grid-cols-2 md:grid-cols-${columns}`;
        return (
            <section className=" p-6">
              <div className="container mx-auto px-4 text-center space-y-6">
                {/* Title */}
                {title && (
                  <h2 className="text-4xl font-bold text-foreground">{title}</h2>
                )}
          
                {/* Subtitle */}
                {subtitle && (
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    {subtitle}
                  </p>
                )}
          
                {/* Stats Grid */}
                <div
                  className={`grid ${columnClass} gap-12 mt-12 text-left sm:text-center`}
                >
                  {stats &&
                    stats.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-start sm:items-center group transition hover:scale-105 hover:shadow-md duration-300"
                      >
                        {item.quantity && (
                          <h3 className="text-5xl font-extrabold text-primary group-hover:text-primary/90 transition">
                            {item.quantity}
                          </h3>
                        )}
          
                        {item.description && (
                          <p className="mt-2 text-base text-muted-foreground max-w-xs text-left sm:text-center">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
              {/* <div className="max-w-full h-2 bg-primary/4 border-1 border-primary/4"></div> */}
            </section>
          );
          
    }

    export default Statistics;
    