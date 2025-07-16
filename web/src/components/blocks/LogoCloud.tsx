import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";


interface LogoCloudProps {
  heading?: string;
  subheading?: string;
  columns?: string;
  primary_label?: string;
  primary_url?: string;
  logos?: Array<LogoCloudItemProps>;
}

interface LogoCloudItemProps {
  title?: string;
  logo?: string;
  route?: string;
}

const LogoCloud = ({
  heading,
  subheading,
  columns = "6",
  primary_label,
  primary_url,
  logos,
}: LogoCloudProps) => {
  const columnClass = `grid-cols-3 sm:grid-cols-8 md:grid-cols-${columns}`;
  return (
    <section className="py-16 bg-muted/50 p-6">
      <div className="container mx-auto max-w-8xl px-4 text-center space-y-6">
        {heading && (
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
            {heading}
          </h2>
        )}

        {subheading && (
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            {subheading}
          </p>
        )}

        {logos && (
          <div className={`mt-10 grid ${columnClass} gap-8 items-center`}>
            {logos.map((item, idx) => (
              <div key={idx} className="flex items-center justify-center">
                {item.route ? (
                  <Link to={`/web/partners/${item.route}`} className="block">
                    <img
                      src={item.logo}
                      alt={item.title || `Logo ${idx + 1}`}
                      className="h-18 max-w-[160px] object-contain mix-blend-darken hover:grayscale-0 transition duration-300"
                    />
                  </Link>
                ) : (
                  <img
                    src={item.logo}
                    alt={item.title || `Logo ${idx + 1}`}
                    className="h-16 max-w-[130px] object-contain mix-blend-darken hover:grayscale-0 transition duration-300"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {primary_label && primary_url && (
          <div className="mt-4">
            <a href={primary_url}>
              <Button variant="secondary" className="hover:text-primary">
                {primary_label}
              </Button>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default LogoCloud;
