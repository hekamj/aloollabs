import { Button } from "../ui/button";

import { motion } from "framer-motion";

interface HoverCardItem {
  title?: string;
  description?: string;
  image?: string;
  primary_label?: string;
  primary_url?: string;
}

interface HoverCardsProps {
  heading?: string;
  subheading?: string;
  services?: HoverCardItem[];
}

const HoverCards = ({ heading, subheading, services = [] }: HoverCardsProps) => {
  return (
    <section className="py-16 px-4 bg ">
      <div className="max-w-4xl mx-auto text-center mb-12">
        {heading && (
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {heading}
          </h2>
        )}
        {subheading && (
          <p className="text-muted-foreground text-lg">{subheading}</p>
        )}
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {services.map((item, idx) => (
          <div key={idx} className="group relative rounded-xl overflow-hidden shadow-md">
            {/* Image */}
            {item.image && (
              <img
                src={item.image}
                alt={item.title ?? "Card image"}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}

            {/* Title Bar */}
            {item.title && (
              <div className={`absolute bottom-0 left-0 w-full ${idx === 1 ? 'bg-black' : 'bg-primary'} bg-opacity-90 text-white text-lg font-semibold px-4 py-3`}>
                {item.title}
              </div>
            )}

            {/* Hover Overlay */}
            {(item.description || (item.primary_label && item.primary_url) || (item.title))  && (
              <motion.div
                initial={{ opacity: 0, y: 2 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className={`absolute inset-0 backdrop-blur-md p-6 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity ${idx === 0 ? 'bg-primary bg-opacity-95' : idx === 1 ? 'bg-black bg-opacity-95' : 'bg-red-600 bg-opacity-95'}`}
              >
                {item.description && (
                  <p className="text-background mb-6 text-lg text-center max-w-prose">{item.description}</p>
                )}
                {item.primary_label && item.primary_url && (
                  <a href={item.primary_url}>
                    <Button variant="default" size="lg">{item.primary_label}</Button>
                  </a>
                )}

              </motion.div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default HoverCards;
