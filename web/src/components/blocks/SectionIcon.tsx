import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import React from "react";

interface SectionIconProps {
  header?: string;
  items?: Array<SectionIconItemProps>;
}

interface SectionIconItemProps {
  icon?: keyof typeof LucideIcons;
  title?: string;
  description?: string;
}

const SectionIcon = ({ header, items }: SectionIconProps) => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {header && (
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">{header}</h2>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {items?.map((item, idx) => (
            <motion.div
              key={idx}
              className=" p-8 rounded-lg shadow-lg bg-card/10 backdrop-blur-md border border-border/20 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {item.icon && (
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {LucideIcons[item.icon] && React.createElement(LucideIcons[item.icon], {
                    className: "w-6 h-6"
                  })}
                </div>
              )}
              {item.title && (
                <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
              )}
              {item.description && (
                <p className="text-dark/70">{item.description}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionIcon;
