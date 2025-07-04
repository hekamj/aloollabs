import { cn } from "@/lib/utils";
import DynamicIcon from "@/utils/DynamicIcon";

interface FeatureWithIconsProps {
  heading?: string;
  columns?: string;
  features?: Array<FeatureWithIconsItemProps>;
}

interface FeatureWithIconsItemProps {
  title?: string;
  description?: string;
  icon?: string;
}

const FeatureWithIcons = (
  { heading,
    columns = "3", 
    features }: FeatureWithIconsProps) => {
      const columnClass = `grid-cols-1 sm:grid-cols-2 md:grid-cols-${columns}`;
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-12">{heading}</h2>
      <div className={`grid ${columnClass} gap-0`}>
        {features && features.map((item, idx) => (
          <div
            key={idx}
            className={cn(
              "flex flex-col py-10 relative group/feature",
              "lg:border-r dark:border-neutral-800",
              (idx === 0 || idx === 4) && "lg:border-l dark:border-neutral-800",
              idx < 4 && "lg:border-b dark:border-neutral-800"
            )}
          >
            {idx < 4 && (
              <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
            )}
            {idx >= 4 && (
              <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
            )}

            <div className="mb-4 relative z-10 px-10 text-primary dark:text-neutral-400">
              {item.icon && <DynamicIcon name={item.icon} className="w-6 h-6" />}
            </div>

            <div className="text-lg font-bold mb-2 relative z-10 px-10">
              <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-primary transition-all duration-200 origin-center" />
              <span className="group-hover/feature:translate-x-2 text-3xl transition duration-200 inline-block text-primary dark:text-primary">
                {item.title}
              </span>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureWithIcons;