import { useFrappeGetDocList } from "frappe-react-sdk";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "../ui/skeleton";

const LOGO_SIZE = "w-28 h-28";

interface LogoListProps {
  heading?: string;
  subheading?: string;
}

export default function LogoList({ heading, subheading }: LogoListProps) {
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
    <div className="mx-auto">
      {/* Heading */}
      {heading && (
        <div className="flex items-end gap-4 mb-4 px-6 sm:px-16">
          <h2 className="text-3xl font-bold text-foreground">{heading}</h2>
          <div className="w-30 h-[2px] bg-primary" />
        </div>
      )}

      {/* Subheading */}
      {subheading && (
        <p className="text-lg text-center text-foreground mb-8 px-4">{subheading}</p>
      )}

      {/* Logo Marquee */}
      <div className="relative w-full overflow-x-hidden">
        {/* Fading sides */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6"
          style={{ width: "fit-content" }}
          animate={{ x: ["100%", "-100%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          }}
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
                  className={`flex items-center justify-center p-2 transform hover:scale-105 transition duration-500 ${LOGO_SIZE}`}
                >
                {item.logo && (
                  <img
                    src={item.logo}
                    alt={`Logo ${idx}`}
                    className="max-w-full max-h-full object-contain"
                  />
                )}
              </Link>
              ))}
        </motion.div>
      </div>

      {/* View All Button */}
      <div className="mt-2 flex justify-center sm:mt-8 px-4">
        <Button variant="outline" className="w-full max-w-sm" asChild>
          <Link to={`/web/partners`}>View All Partners</Link>
        </Button>
      </div>
    </div>
  );
}
