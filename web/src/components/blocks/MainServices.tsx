import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";

interface MainServicesProps {
  heading?: string;
  subheading?: string;
  services?: Array<MainServicesItemProps>;
}

interface MainServicesItemProps {
  title?: string;
  description?: string;
  image?: string;
  primary_label?: string;
  primary_url?: string;
}

const MainServices = ({ heading, subheading, services }: MainServicesProps) => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Heading */}
      {heading && (
        <h2 className="text-4xl font-bold text-center  mb-4">
          {heading}
        </h2>
      )}

      {/* Subheading */}
      {subheading && (
        <p className="text-lg text-center text-gray-600 mb-12">
          {subheading}
        </p>
      )}

      {/* Services List */}
      {services && (
        <div className="space-y-12">
          {services.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-8 bg-background p-3 rounded-lg hover:shadow-md transition-shadow duration-300`}
            >
              {/* Image */}
              {item.image && (
                <div className="flex-1">
                  <img
                    src={item.image}
                    alt={item.title || "Service Image"}
                    className="w-full h-full object-cover aspect-square"
                  />
                </div>
              )}

              {/* Content */}
              <div className="flex-1">
                {/* Title */}
                {item.title && (
                  <h3 className="text-3xl font-semibold  mb-4">
                    {item.title}
                  </h3>
                )}

                {/* Description */}
                {item.description && (
                  <p className="text-gray-600 mb-6 line-clamp-2">
                    {item.description}
                  </p>
                )}

                {/* Button */}
                {item.primary_url && item.primary_label && (
                  <a href={item.primary_url}>
                    <Button variant="default" size="lg" className="">
                      {item.primary_label}
                      <ArrowUpRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MainServices;