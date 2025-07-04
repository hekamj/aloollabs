import DynamicIcon  from "@/utils/DynamicIcon";

interface Feature89Props {
  overheadlabel?: string;
  heading?: string;
  subheading?: string;
  image?: string;
  items?: Array<Feature89ItemProps>;
}

interface Feature89ItemProps {
  icon?: string;
  title?: string;
  subtitle?: string;
}

const Feature89 = ({ overheadlabel, heading, subheading, image, items = [] }: Feature89Props) => {
  return (
    <section className="overflow-hidden py-2 px-6 ml-12">
      <div className="container relative">
        <div className="pointer-events-none absolute inset-0 -top-20 -z-10 mx-auto hidden size-[500px] bg-[radial-gradient(hsl(var(--muted-foreground))_1px,transparent_1px)] opacity-25 [background-size:6px_6px] [mask-image:radial-gradient(circle_at_center,white_250px,transparent_250px)] lg:block"></div>

        {/* Heading Section */}
        <div className="relative flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full max-w-150 shrink-0">
          {overheadlabel && (
              <div className="flex items-center mt-6 gap-2">
                  <div className="w-10 h-px bg-primary border-1 border-primary"></div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">
                  {overheadlabel}
                  </p>
                  </div>
                    )}
  
            {heading && (
              <h2 className="mb-3 mt-6 text-3xl font-medium lg:text-4xl">
                {heading}
              </h2>
            )}
            {subheading && (
              <p className="text-muted-foreground text-sm">{subheading}</p>
            )}
          </div>

          {image && (
            <div className="hidden w-full max-w-3xl shrink-0 lg:block">
              <img
                src={image}
                alt="Feature Image"
                className="max-h-[450px] w-full min-w-[450px] max-w-3xl rounded-lg border object-cover"
              />
            </div>
          )}
        </div>

        {/* Feature Items */}
        {items.length > 0 && (
          <div className="relative mt-8 grid md:grid-cols-4">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-y-6 px-2 py-10 md:p-6 lg:p-8"
              >
                {item.icon && <DynamicIcon name={item.icon} className="w-6 h-6 text-primary" />}
                <div>
                  <h3 className="text-2xl text-primary font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-1 text-md">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}

            {/* Responsive Borders */}
            <div className="bg-input absolute -inset-x-4 top-0 h-px md:hidden"></div>
            <div className="bg-input absolute -inset-x-4 top-[-0.5px] row-start-2 h-px md:hidden"></div>
            <div className="bg-input absolute -inset-x-4 top-[-0.5px] row-start-3 h-px md:hidden"></div>
            <div className="bg-input absolute -inset-x-4 bottom-0 row-start-4 h-px md:hidden"></div>
            <div className="bg-input absolute -left-2 -top-2 bottom-0 w-px md:hidden"></div>
            <div className="bg-input absolute -right-2 -top-2 bottom-0 col-start-2 w-px md:hidden"></div>
            <div className="bg-input absolute -inset-x-2 top-0 hidden h-px md:block"></div>
            <div className="bg-input absolute -top-2 bottom-0 left-0 hidden w-px md:block"></div>
            <div className="bg-input absolute -left-[0.5px] -top-2 bottom-0 col-start-2 hidden w-px md:block"></div>
            <div className="bg-input absolute -left-[0.5px] -top-2 bottom-0 col-start-3 hidden w-px md:block"></div>
            <div className="bg-input absolute -top-2 bottom-0 right-0 hidden w-px md:block"></div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Feature89;
