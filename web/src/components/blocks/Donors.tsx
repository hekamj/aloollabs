import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useFrappeGetDocList } from "frappe-react-sdk";

interface DonorsProps {
  heading?: string;
  subheading?: string;
  columns?: string;
  primary_label?: string;
  primary_url?: string;

}

const Donors = ({
  heading="Our Partners",
  subheading,
  columns = "6",
  primary_label="View All",
  primary_url="/web/partners",
 
}: DonorsProps) => {
  const { data, isLoading, error } = useFrappeGetDocList("Partner", {
    fields: ["name", "title", "logo", "route", "published"],
    filters: [["published", "=", 1]],
    orderBy: {
      field: "modified",
      order: "desc",
    },
    limit: 18,
  });
  if (error) {
    return <p className="text-red-500 text-center mt-6">Failed to load partners.</p>;
  }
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

        {data && (
          <div className={`mt-10 grid ${columnClass} gap-8 items-center`}>
            {data.map((partner, idx) => (
              <div key={idx} className="flex items-center justify-center">
                {partner.route ? (
                  <Link to={`/web/partners/${partner.route}`} className="block">
                    <img
                      src={partner.logo}
                      alt={partner.title || `Logo ${idx + 1}`}
                      className="h-18 max-w-[160px] object-contain mix-blend-darken hover:grayscale-0 transition duration-300"
                    />
                  </Link>
                ) : (
                  <img
                    src={partner.logo}
                    alt={partner.title || `Logo ${idx + 1}`}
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

export default Donors;
