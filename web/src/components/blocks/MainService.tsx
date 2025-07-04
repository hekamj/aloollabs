import { Button } from "../ui/button";

interface MainServiceProps {
  heading?: string;
  subheading?: string;
  services?: Array<MainServiceItemProps>;
}

interface MainServiceItemProps {
  title?: string;
  description?: string;
  image?: string;
  primary_label?: string;
  primary_url?: string;
}

const MainService = ({ heading, subheading, services }: MainServiceProps) => {
  return (
    <section className="rounded-lg p-6 md:p-10">
      {heading && (
        <div className="text-center mb-8">
          <h2 className="scroll-m-20 text-2xl font-extrabold lg:text-4xl mb-4">{heading}</h2>
          {subheading && (
            <p className="text-gray-600 text-lg">{subheading}</p>
          )}
        </div>
      )}
      
      {services && services.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md  flex flex-col">
              {service.image && (
                <div className="mb-2 relative  overflow-hidden ">
                  <img
                    src={service.image}
                    alt={service.title || "Service image"}
                    className="rounded-lg object-cover w-full h-48  transition-transform duration-300 hover:scale-105 "
                  />
                </div>
              )}
              
              <div className="flex flex-col flex-grow px-4 space-y-3">
                {service.title && (
                  <h3 className=" font-bold text-foreground hover:text-primary">{service.title}</h3>
                  //  <a href="#" onClick={() => navigate(`/web/projects/${service.name}`)}>
                  // </a>
                )}
                
                {service.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow mb-4">{service.description}</p>
                )}
                
                {service.primary_url && service.primary_label && (
                  <div className="mt-auto">
                    <a href={service.primary_url}>
                      <Button>{service.primary_label}</Button>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MainService;
