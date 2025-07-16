import { useFrappeGetDocList } from "frappe-react-sdk";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function PartnersPage() {
  const { data, isLoading, error } = useFrappeGetDocList("Partner", {
    fields: ["name", "title", "logo", "route", "published"],
    filters: [["published", "=", 1]],
    orderBy: {
      field: "modified",
      order: "desc",
    },
  });

  if (error) {
    return <p className="text-red-500 text-center mt-6">Failed to load partners.</p>;
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-2">Our Partners</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We collaborate with organizations that share our mission.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-6 md:grid-cols-6 lg:grid-cols-5 gap-6">
          {isLoading
            ? Array.from({ length: 10 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full rounded-xl" />
              ))
            : data?.map((partner) => (
                <Link to={`/web/partners/${partner.route}`} className="block">
                <img
                  src={partner.logo }
                  alt={partner.title || `Logo `}
                  className="h-18 max-w-[160px] object-contain mix-blend-darken hover:grayscale-0 transition duration-300"
                />
              </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
