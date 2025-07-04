import { motion } from "framer-motion";

interface LogoGridProps {
  heading?: string;
  subheading?: string;
  items?: Array<LogoGridItemProps>;
}

interface LogoGridItemProps {
  logo?: string;
}

const LOGO_SIZE = "w-28 h-28";

const LogoGrid = ({ heading, subheading, items = [] }: LogoGridProps) => {
  // Duplicate items for seamless loop
  // const loopItems = [...items, ...items];

  return (
    <div className=" mx-auto ">
      {/* Heading */}
      {heading && (
  <div className="flex items-end gap-4 mb-4 px-16">
    <h2 className="text-3xl font-bold text-foreground">
      {heading}
    </h2>
    <div className="w-30 h-[2px] bg-primary" />
  </div>
)}


      {/* Subheading */}
      {subheading && (
        <p className="text-lg text-center text-foreground mb-8">
          {subheading}
        </p>
      )}

      {/* Logo Marquee */}
      <div className="relative w-full overflow-x-hidden">
         {/* Fading effect on the far sides */}
         <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none z-10"></div>
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none z-10"></div>

        <motion.div
          className="flex gap-6"
          style={{ width: "fit-content" }}
          animate={{ x: ["100%", "-100%"] }} // Start offscreen right, scroll left
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 20, // Slower = smoother
            ease: "linear",
          }}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-center p-2 transform hover:scale-105 transition duration-500 ${LOGO_SIZE}`}
            >
              {item.logo && (
                <img
                  src={item.logo}
                  alt={`Logo ${idx}`}
                  className="max-w-full max-h-full object-contain"
                />
              )}
            </div>
          ))}
        </motion.div>
      </div>
      {/* <div className="max-w-full h-2 bg-primary border-1 border-primary"></div> */}
    </div>
  );
};

export default LogoGrid;
